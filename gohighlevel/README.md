# GoHighLevel: the ProofTell app

An OAuth app for sub-accounts (locations) with a backend of ours (D190, the plan's §7): a sub-account connects to a
ProofTell organization from the dashboard (or the marketplace's install), its workflows get the four checks as
actions, and Check all contacts reads its contacts into a file whose results are saved on them as custom fields
(the api's `GoHighLevelCrm`). The backend is the api's `prooftell.integrations` package; this folder is the app
GoHighLevel hosts, as the `ghl` CLI (`@gohighlevel/marketplace-cli`) keeps it. The public app's listing and what its
review asks for: `LISTING.md`.

| Workspace | App | Listing | Its actions call | Redirect |
|-----------|-----|---------|------------------|----------|
| `production/` | ProofTell, 6aedd79314f3ff12d05de224 | public, white-label friendly | `https://api.prooftell.com/integrations/sub-account/actions/<check>` | `https://app.prooftell.com/integrations/sub-account/callback` |
| `staging/` | ProofTell staging, 6aede33f959132de0efc66b5 | private | `https://api.prooftell.dev/…` | `https://app.prooftell.dev/…` and `http://localhost:5173/…` |

- **The addresses say `sub-account`, never GoHighLevel's name**: a white-label app's redirect (and webhook) URLs may
  not carry it. The api and the dashboard map the slug to the platform `gohighlevel`.
- **Nothing a user of the app reads names GoHighLevel or HighLevel** (D275): the dashboard's card and connect page, the
  api's messages, the site's guide (`/integrations#sub-account`), the listing, its pictures and the videos say "your
  CRM" or LeadConnector, the name the marketplace's rules allow, and show no logo of either. This folder, the code and
  the logs keep the name: none is shown to a user. The api's `WhiteLabelTest` and the dashboard's spec hold it.
- **The listing's pictures**: `scripts/listing.cjs` draws `assets/listing-1.png` to `-5.png` from `scripts/listing.html`
  (`NODE_PATH=<playwright's node_modules> CH=<chromium> node scripts/listing.cjs`); the rules they follow: `LISTING.md`.
- **Scopes**: `contacts.readonly`, `contacts.write`, `locations.readonly`, `locations/customFields.readonly`,
  `locations/customFields.write` (the api's `GoHighLevelOAuth.SCOPES`, pinned by its test): each for a thing the app
  does, since the review wants every one shown in use (`LISTING.md`). The workflow actions need none. Both apps allow these
  five and nothing more.
- **A live version's scopes and redirects are locked**: `ghl app draft` makes a draft version, `ghl app pull --version
  <its id> --force` points the workspace at it, then the edit in `ghl-app.json`, `ghl app push`, and `ghl app publish
  --version <x.y.z> --agency-notes "…" --force`; the version takes the app's id back, so `ghl app pull --force` once
  more. A sub-account gets the new scopes at its next install: uninstall there, then connect again.
- **The actions** are written by `scripts/build.mjs` into both workspaces, a draft version alone (a published one
  stays as the portal has it); never edit their JSON by hand. Each calls our
  endpoint with the header `X-ProofTell-Action-Secret`, its value injected at push from `PROOFTELL_GHL_ACTION_SECRET`
  (lines 9 and 10 of `keys/gohighlevel.txt`, staging then production): how the api knows the request is GoHighLevel's.
  An action key is unique across the developer account, so production's are `prooftell_phone_lookup`,
  `prooftell_email_verification`, `prooftell_ip_lookup`, `prooftell_risk_assessment`, staging's the short ones.
- **The webhook** address is `https://api.prooftell.<com|dev>/integrations/sub-account/events`: GoHighLevel posts the
  app's install and uninstall there, signed with its Ed25519 key; an uninstall ends the connection.
- `keys/gohighlevel.txt`: each app's client id and secret (a client key: `ghl app keys`), the two action secrets, and
  the password of the developer sandbox agency "ProofTell sandbox" (company qRExp8SdaHsct2IZlK1J, until 2027-05-06),
  where the staging app is installed and tried.
- The CLI's own guides (`CLAUDE.md`, `AGENTS.md`, `HIGHLEVEL_*.md`) are rewritten at each pull and ignored here.

## Commands

The CLI logs in through a browser and a loopback port on the machine it runs on: from forge, `node scripts/login.mjs`
prints the approval link and waits an hour; the approver pastes back the failed `http://127.0.0.1:…/callback?…`
address, and `curl '<address>'` on forge completes the login. Then, in a workspace:

```sh
npx -y -p @gohighlevel/marketplace-cli@1.1.0 ghl app pull --force       # refresh from the portal (actions too)
node ../scripts/build.mjs                                               # rewrite the actions after a pull
PROOFTELL_GHL_ACTION_SECRET=$(sed -n 9p ../../../keys/gohighlevel.txt) \
  npx -y -p @gohighlevel/marketplace-cli@1.1.0 ghl app actions push      # staging (production: line 10)
npx -y -p @gohighlevel/marketplace-cli@1.1.0 ghl app validate --remote  # publish readiness, before `ghl app publish`
```

A push or a pull rewrites the action headers' value as `${remote}` (GoHighLevel keeps the secret): push after
`build.mjs`, which writes the `${env:…}` reference again. **An action shows in a workflow's builder only once published**
(`ghl app actions publish <key> --notes "…" --force`); staging's four are (the phone's at 1.1, without the fraud
level, D269), and production's four (1.0). To change a published action: `ghl app pull --force` first (a local file
that differs from the portal's published version is refused), `ghl app actions new-version <key>`, then `build.mjs`,
push, publish. From the Mac the CLI runs on forge, whose non-interactive shell has no `npx` on its path:
`ssh forge 'export PATH=$HOME/.nvm/versions/node/v24.21.0/bin:$PATH; cd ~/projects/prooftell/integrations/gohighlevel/<workspace> && …'`. The staging app is live
(1.1.0, private). A draft is installed by its version: the api adds `version_id` to the consent link whenever its secret holds `versionId`, which comes
out once the app is live. The public app enters the marketplace's review with `ghl app publish`.
