#!/usr/bin/env bash
# Runs on the web server: the only thing the deploy key may do (a forced command in ~/.ssh/authorized_keys,
# written by scripts/setup-deploy-key.sh). The website's folder is fixed there, not chosen by the caller.
#
#   site-receive.sh <web root>      with SSH_ORIGINAL_COMMAND = manifest | deploy
#
# manifest  prints the list of files the last complete deploy left (empty when there is none)
# deploy    reads a .tar.gz from stdin: `manifest` (sha1 + path of every file of the new build) and `files/` (the changed
#           ones). Everything is checked before the website is touched; then assets, pages, removals, manifest.
set -euo pipefail
export LC_ALL=C
umask 022

ROOT=$(cd "${1:?web root}" && pwd)
MANIFEST=$ROOT/.deploy-manifest
die() { echo "site-receive: $*" >&2; exit 1; }
[ ! -e "$ROOT/public_html" ] && [ ! -e "$ROOT/DO_NOT_UPLOAD_HERE" ] || die "not a web root"

case "${SSH_ORIGINAL_COMMAND:-}" in
  manifest) [ ! -f "$MANIFEST" ] || cat "$MANIFEST"; exit 0 ;;
  deploy) ;;
  *) die "only 'manifest' and 'deploy' are allowed" ;;
esac

# Next to the web root, so it is on the same disk and not reachable from the web
work=$(mktemp -d "$(dirname "$ROOT")/.deploy.XXXXXX")
trap 'rm -rf "$work"' EXIT
exec 9> "$(dirname "$ROOT")/.deploy.lock"
flock -w 60 9 || die "another deploy is running"

# (Hostinger's shell has no /dev/fd, so temporary files instead of <(…))
mkdir "$work/in"
tar -xzf - -C "$work/in" --no-same-owner --no-same-permissions || die "the archive is incomplete"
new=$work/in/manifest; files=$work/in/files
[ -s "$new" ] || die "no manifest in the archive"
mkdir -p "$files"

# --- checks: nothing on the website has changed yet ---
[ -z "$(find "$work/in" ! -type f ! -type d -print -quit)" ] || die "links and special files are not allowed"
if grep -Evq '^[0-9a-f]{40}  [^/]' "$new"; then die "bad line in the manifest"; fi
paths() { cut -c43- "$1" | sort; }
# (whole files, not pipes, into grep -q: it stops at the first match, which pipefail would read as "no match")
sort "$new" > "$work/new.s"; paths "$new" > "$work/new.p"
if grep -Eq '(^|/)\.\.?(/|$)|^\.well-known(/|$)|^\.deploy-manifest$' "$work/new.p" ; then die "bad path in the manifest"; fi
if grep -Eiq '\.(php[0-9]*|phtml|phar|cgi|pl|py|sh)$|(^|/)\.user\.ini$' "$work/new.p" ; then die "this site is static: no scripts"; fi
grep -qx 'index.html' "$work/new.p" || die "no index.html in the build"
(cd "$files" && find . -type f -printf '%P\n' | sort) > "$work/changed"
[ -z "$(comm -23 "$work/changed" "$work/new.p")" ] || die "the archive has files that are not in its manifest"
# Changed files must match their fingerprint; the others must be on the website already, unchanged since the last deploy
(cd "$files" && find . -type f -printf '%P\0' | sort -z | xargs -0 -r sha1sum | sed -E 's/^([0-9a-f]{40}) [ *]/\1  /') | sort > "$work/sent"
[ -z "$(comm -23 "$work/sent" "$work/new.s")" ] || die "a file was damaged on the way"
touch "$work/old"; [ ! -f "$MANIFEST" ] || cp "$MANIFEST" "$work/old"
sort "$work/old" > "$work/old.s"; paths "$work/old" > "$work/old.p"
comm -23 "$work/new.s" "$work/sent" > "$work/kept"
[ -z "$(comm -23 "$work/kept" "$work/old.s")" ] || die "the website changed since this deploy was prepared"
cut -c43- "$work/kept" > "$work/kept.p"
while IFS= read -r f; do [ -f "$ROOT/$f" ] || die "missing on the website: $f"; done < "$work/kept.p"

# --- go live: without a manifest the next deploy sends everything, so a cut here repairs itself ---
rm -f "$MANIFEST"
find "$files" -type d -exec chmod 755 {} +; find "$files" -type f -exec chmod 644 {} +
# Pages last, so a page is never live before the scripts and images it uses. rsync swaps each file in whole.
page='(\.html|\.txt|(^|/)\.htaccess)$'
grep -Ev "$page" "$work/changed" > "$work/assets" || true
grep -E "$page" "$work/changed" > "$work/pages" || true
rsync -t --ignore-times --files-from="$work/assets" "$files/" "$ROOT/"
rsync -t --ignore-times --files-from="$work/pages" "$files/" "$ROOT/"
comm -23 "$work/old.p" "$work/new.p" > "$work/removed"
removed=0
while IFS= read -r f; do
  case "/$f/" in */../*|*/./*|//*) continue ;; esac
  rm -f -- "$ROOT/$f"; removed=$((removed + 1))
  (cd "$ROOT" && rmdir -p --ignore-fail-on-non-empty -- "$(dirname "$f")") 2> /dev/null || true
done < "$work/removed"
cp "$new" "$MANIFEST.new" && mv "$MANIFEST.new" "$MANIFEST"
echo "Live: $(wc -l < "$work/changed") files changed, $removed removed, $(wc -l < "$work/kept") unchanged"
