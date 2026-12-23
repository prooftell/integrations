# Attio: the ProofTell app

An app on Attio's App SDK (React and TypeScript, run by Attio) and the public API key: no backend of ours, no change to
our API. One connection per workspace, a ProofTell key, live or sandbox.

- **Four workflow steps**, the connectors' actions (`../CLAUDE.md`): Look up a phone number, Verify an email address,
  Look up an IP address, Assess the risk of an identity (`src/app/blocks/`, a folder each: `block.ts` its inputs,
  `configurator.tsx` its form and its outputs, `execute.ts` its run). A step sent again after an answer was lost would
  be charged twice, so only a check the API refused unrun (429, 503) is marked retryable.
- **Check with ProofTell** on selected people (`src/app/extensions/check-with-prooftell/`): the dialog says how many
  phone numbers and email addresses will be checked and that each is charged, then the run goes ten people at a time
  (Attio ends a server function after 30 seconds) and saves the results on each person. Up to 1,000 people a run.
  Closing the page stops it; what was saved stays.
- **Six fields on people**, added at the first run (`src/lib/people.ts`): phone valid, line type, phone country, email
  result, email reason, checked on. Never rename a slug.

A block's, an extension's and an output's id never change once the app is published.

## Working on it

```sh
npm install
npm run typecheck && npm run lint && npx attio build   # Attio's own build needs no account
K=$(sed -n 7p ../../keys/smoke-accounts.txt | grep -o 'pt_test_[A-Za-z0-9_]*' | head -1)
PROOFTELL_KEY="$K" npm test                            # the real API is staging's, in its sandbox; Attio is a fake
```

`npm run dev` runs it in a workspace, signed in with `npx attio login`.

## Publishing

1. An Attio account on `admin@prooftell.com` with a workspace (the free plan runs workflows and apps), then at
   https://build.attio.com a developer account named ProofTell, its logo `assets/logo-800.png`
   (`scripts/icon.cjs`).
2. There, the app `prooftell`: a workspace connection of type Secret, its help the connectors' text about the key; the
   scopes `object_configuration:read-write` (adds the six fields) and `record_permission:read-write` (reads the selected
   people, saves the results).
3. `npx attio version create`; the private invite link serves up to 25 workspaces with no review: prove the four steps
   and the people action there, then put the app on the pages (D189).
4. **Publish app** in the console with `LISTING.md`; Attio aims to answer within a week. It asks for a walkthrough
   video and three to seven designed images, 2960 × 1848, no raw screenshots.
