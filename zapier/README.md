# ProofTell for Zapier

The Zapier integration, a zapier-platform-cli 19 app: `authentication.js` (an API key, tested on
`GET /v1/balance`), `middleware.js` (the bearer header and the User-Agent before each request; the api's
`{error: {code, message}}` shown as it is after, a 429 left to Zapier to retry), four creates in `creates/`
(a check runs and is charged, so none is a search), one polling trigger in `triggers/`, and the tests in
`test/`. `lib/api.js` holds the base URL: `https://api.prooftell.com` as shipped, `PROOFTELL_API_BASE` for the
tests. The directory copy is `LISTING.md`, the Zap templates `TEMPLATES.md`. The words everywhere follow the workspace's plan
(`plans/2026-10-31-integrations.md` §1): the brand is ProofTell, sentence case, no emoji, the levels' provider
never named.

## Commands

```sh
npm install --ignore-scripts        # once; zapier-platform-cli is a dev dependency, so `npx zapier-platform` works here
npx zapier-platform validate --without-style # the schema checks, no login needed (the style checks need an account)
npx zapier-platform test                     # the tests: see below for the environment they need
NODE_PATH=<playwright's node_modules> CH=<chromium> node scripts/logo.cjs   # re-renders assets/logo-512.png from the mark
```

## Tests

The tests call staging (`https://api.prooftell.dev`) with the smoke organization's sandbox key, line 7 of the
workspace's `keys/smoke-accounts.txt`. Both reach the tests through the environment and nothing else: the key is
never printed, echoed, logged or written to a file, and no `.env` is ever committed. From this folder:

```sh
PROOFTELL_API_BASE=https://api.prooftell.dev \
PROOFTELL_API_KEY=$(sed -n 7p ../../keys/smoke-accounts.txt) \
npx zapier-platform test
```

Every create is tested on the sandbox's documented inputs (`api/openapi.yaml` says each) and on the api's
errors as they reach the user; the creates' suite runs with a sandbox key only, since the same inputs are real,
charged checks with a live key, answered differently. The trigger lists files, which need a live key: with the
sandbox key its listing test is skipped and the sandbox's 501 is tested instead. The live smoke key, line 10 of
the same file (the `^pt_live_` line), runs the trigger's file alone:

```sh
PROOFTELL_API_BASE=https://api.prooftell.dev \
PROOFTELL_API_KEY=$(sed -n 10p ../../keys/smoke-accounts.txt) \
npx zapier-platform test -- test/triggers.test.js
```

## Publishing

The integration is public, in beta until 2027-02-15: app 248997 of ProofTell's developer account (`.zapierapprc` holds the
app's id, no secret). No command needs a sign-in:

```sh
ZAPIER_DEPLOY_KEY=$(sed -n 2p ../../keys/zapier.txt) npx zapier-platform versions   # each version, its state and its users
```

**A new version** is a bump of `version` in `package.json`, its section in `CHANGELOG.md` (`promote` requires it), `npx zapier-platform push`,
then `promote <version> --yes` and, once users are on the one before, `migrate <old> <new>`. A promoted version that has users cannot be
pushed over. A new trigger or action is looked at by Zapier; `npx zapier-platform validate` lists what its publishing still asks for.
A description stays one sentence, with no app name and no billing; an output field is snake_case (the reviewer's rules).

**A Zap template**: `TEMPLATES.md`.

**What the first release took** (November 2026), should an app be registered again: `register` with `LISTING.md`'s values, `push`; a ProofTell organization
with a balance, where Zapier's reviewers are invited; one Zap per action, turned on, with a run each, and the trigger's after a file run to
completion; three Zapier accounts each with a live Zap (S001); the logo, `assets/logo-512.png`, uploaded in developer.zapier.com (M004); then
`promote` and the form it answers with, filled in from `LISTING.md`.
