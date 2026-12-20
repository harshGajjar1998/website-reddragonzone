#!/usr/bin/env bash
# Send the static build to the web server as one archive of the changed files (scripts/site-receive.sh unpacks it).
#
#   DEPLOY_SSH_TARGET=user@host DEPLOY_SSH_PORT=… DEPLOY_SSH_HOST_KEY=… DEPLOY_SSH_KEY=… scripts/deploy-ssh.sh [out]
#
# Same fingerprint list (.deploy-manifest) as scripts/deploy-ftp.sh, so either can follow the other.
set -euo pipefail
export LC_ALL=C

OUT=${1:-out}
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

if [ -n "${DEPLOY_REMOTE:-}" ]; then # tests: a command to run in place of ssh
  remote() { $DEPLOY_REMOTE "$1"; }
else
  : "${DEPLOY_SSH_TARGET:?}" "${DEPLOY_SSH_PORT:?}" "${DEPLOY_SSH_HOST_KEY:?}" "${DEPLOY_SSH_KEY:?}"
  (umask 077; printf '%s\n' "$DEPLOY_SSH_KEY" > "$work/key")
  echo "[${DEPLOY_SSH_TARGET#*@}]:$DEPLOY_SSH_PORT $DEPLOY_SSH_HOST_KEY" > "$work/known_hosts"
  remote() {
    ssh -i "$work/key" -p "$DEPLOY_SSH_PORT" -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=20 \
      -o ServerAliveInterval=15 -o StrictHostKeyChecking=yes -o UserKnownHostsFile="$work/known_hosts" "$DEPLOY_SSH_TARGET" "$1"
  }
fi
# The server sometimes doesn't answer GitHub for a while; ssh exits 255 when it can't connect
retry() {
  local n code
  for n in 1 2 3 4; do
    code=0; "$@" || code=$?
    [ "$code" = 255 ] && [ "$n" -lt 4 ] || return "$code"
    echo "No connection (try $n), waiting" >&2; sleep $((n * 20))
  done
}

(cd "$OUT" && find . -type f ! -path './.well-known/*' -printf '%P\0' | sort -z | xargs -0 sha1sum | sed -E 's/^([0-9a-f]{40}) [ *]/\1  /') > "$work/manifest"
get_manifest() { remote manifest > "$work/old"; }
retry get_manifest
sort "$work/old" > "$work/old.s"; sort "$work/manifest" > "$work/new.s"
comm -13 "$work/old.s" "$work/new.s" | cut -c43- > "$work/changed"
echo "Changed: $(wc -l < "$work/changed") of $(wc -l < "$work/manifest") files"

tar -cf "$work/site.tar" -C "$work" manifest
tar -rf "$work/site.tar" -C "$OUT" --transform 's,^,files/,' --verbatim-files-from --no-recursion -T "$work/changed"
gzip -6 "$work/site.tar"
echo "Archive: $(du -h "$work/site.tar.gz" | cut -f1)"
send() { remote deploy < "$work/site.tar.gz"; }
retry send
