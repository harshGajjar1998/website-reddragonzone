# Faster deploys

**Problem:** a code change alters every page (the build ID is in each one), so about 4,200 small files went up one by one over FTPS: 25 to 30
minutes. The build itself takes under 2 minutes.

**Approach:** the build packs the changed files into one archive (about 40 MB) and sends it over SSH. A script on the server checks it, then
puts the files live: assets, then pages, then removals. The change list is the same `.deploy-manifest`, so SSH and FTPS deploys can follow each
other. FTPS stays as the fallback when SSH isn't set up or fails.

**Safety**
- The deploy key can only run `site-receive.sh` for this one website folder (forced command, no shell, no forwarding).
- Before the site is touched, the script refuses: damaged or cut archives, files not in the list, paths outside the folder, links, scripts
  (PHP etc.), a build without a homepage, and a site that changed in the meantime.
- The site can carry its own `.htaccess`, so treat the key like the FTP password.

**Files:** `scripts/deploy-ssh.sh` (GitHub), `scripts/site-receive.sh` (server; run the setup again after changing it),
`scripts/setup-deploy-key.sh` (one-time setup by the owner), `.github/workflows/deploy-hostinger.yml`.

**Tested** on a copy of the live site on the server: no change, every page changed (18 s), full upload (46 s), and 12 bad inputs, all refused.

**How to check:** after the setup, push a code change; the "Upload over SSH" step should take about a minute and the FTPS step be skipped.

**Undo:** delete the `DEPLOY_SSH_KEY` secret (FTPS takes over) and the `redragon-site-deploy` line in `~/.ssh/authorized_keys` on the server.
