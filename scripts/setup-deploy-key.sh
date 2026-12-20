#!/usr/bin/env bash
# One-time setup of the fast deploy, run by the owner on their own computer (needs SSH access to the server and `gh`
# signed in). Run it again to replace the key.
#
#   bash scripts/setup-deploy-key.sh user@host port website-domain ~/.ssh/your-key
#
# Makes a key that can only run scripts/site-receive.sh for this one website, tries it, and saves it as a GitHub
# secret. The private key is never shown and is deleted from this computer at the end.
set -euo pipefail
TARGET=${1:?user@host} PORT=${2:?port} DOMAIN=${3:?website domain} ADMIN_KEY=${4:?your SSH key}
NAME=redragon-site-deploy
cd "$(dirname "$0")/.."
tmp=$(mktemp -d); chmod 700 "$tmp"
trap 'rm -rf "$tmp"' EXIT
admin() { ssh -i "$ADMIN_KEY" -p "$PORT" -o IdentitiesOnly=yes -o BatchMode=yes "$TARGET" "$@"; }
gh_() { env -u GH_TOKEN gh "$@"; }

gh_ auth status > /dev/null || { echo "Sign in first: gh auth login" >&2; exit 1; }
host_key=$(ssh-keygen -F "[${TARGET#*@}]:$PORT" | awk '$2 == "ssh-ed25519" { print $2, $3; exit }')
[ -n "$host_key" ] || { echo "Connect to the server once by hand first, so its host key is known here" >&2; exit 1; }
root=$(admin "cd ~/domains/'$DOMAIN'/public_html && pwd -P")

echo "› Installing the receiver and the limited key"
ssh-keygen -q -t ed25519 -N '' -C "$NAME" -f "$tmp/key"
admin 'mkdir -p ~/apps/site-deploy && cat > ~/apps/site-deploy/site-receive.sh && chmod 700 ~/apps/site-deploy' < scripts/site-receive.sh
remove_key() { admin "grep -v ' $NAME\$' ~/.ssh/authorized_keys > ~/.ssh/authorized_keys.new; chmod 600 ~/.ssh/authorized_keys.new && mv ~/.ssh/authorized_keys.new ~/.ssh/authorized_keys"; }
admin 'cp -p ~/.ssh/authorized_keys ~/.ssh/authorized_keys.before-site-deploy; [ -z "$(tail -c1 ~/.ssh/authorized_keys)" ] || echo >> ~/.ssh/authorized_keys'
remove_key
echo "command=\"bash \$HOME/apps/site-deploy/site-receive.sh $root\",restrict $(cat "$tmp/key.pub")" | admin 'cat >> ~/.ssh/authorized_keys'

echo "› Trying it: the file list must work, anything else must be refused"
limited() { ssh -i "$tmp/key" -p "$PORT" -o IdentitiesOnly=yes -o BatchMode=yes "$TARGET" "$1"; }
files=$(limited manifest | wc -l) || files=0
if [ "$files" -lt 100 ] || limited 'echo OPEN' 2> /dev/null | grep OPEN > /dev/null; then
  remove_key
  echo "The limited key didn't behave as it should (file list: $files lines). It was removed again; nothing else changed." >&2
  exit 1
fi
echo "  file list: $files files; other commands: refused"

echo "› Saving the GitHub secrets"
gh_ secret set DEPLOY_SSH_KEY < "$tmp/key"
gh_ secret set DEPLOY_SSH_TARGET --body "$TARGET"
gh_ secret set DEPLOY_SSH_PORT --body "$PORT"
gh_ secret set DEPLOY_SSH_HOST_KEY --body "$host_key"
echo "Done. The next deploy uses it."
