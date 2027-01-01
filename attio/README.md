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
  Closing the page stops it; what was saved stays. The run stops at once when Attio saves nothing, so nothing more is
  charged.
- **Six fields on people**, added at the first run (`src/lib/people.ts`): phone valid, line type, phone country, email
  result, email reason, checked on. Never rename a slug. A title starts with what the field holds: Attio cuts it short. A
  workspace may archive one: Attio refuses a whole save that names an archived field, so the run leaves it out, and
  does not run a check none of whose fields is left.

How Attio's workflows treat a step, seen in the test workspace:

- A person's phone numbers and email addresses are lists: Attio warns in the editor and gives the step the first.
- An empty value fails the run before our code is called, "Continue on error" or not: a workflow over people who may
  have no number needs a condition before the step (to say in the setup guide).
- A step that ran costs one of Attio's own credits; a refused one costs none.
- A value typed in a step's field counts once the field is left; until then the step says "This input is required".
- A result with no value is not shown, so "Why the level is missing" says why a phone level did not answer
  (`not_offered_in_country` where line status does not run).
- Attio refuses the UK's and France's numbers kept for drama (+447700900123): try the sandbox with +1 202 555 01xx.

A block's, an extension's and an output's id never change once the app is published.

## Working on it

```sh
npm install
npm run typecheck && npm run lint && npx attio build   # Attio's own build needs no account
K=$(sed -n 7p ../../keys/smoke-accounts.txt | grep -o 'pt_test_[A-Za-z0-9_]*' | head -1)
PROOFTELL_KEY="$K" npm test                            # the real API is staging's, in its sandbox; Attio is a fake
```

`npm run dev -- -w prooftell` runs it in the test workspace, signed in with `npx attio login` (kept in the Mac's keychain, and forgotten
after some days without use: `npx attio whoami` says). It needs a real terminal, as `login` and `version` do: from a session without one, the workspace's
`tools/in-terminal.py`.

## Publishing

1. The Attio account is the company's: the workspace `prooftell` for the tests, and at https://build.attio.com the
   developer account ProofTell, its logo `assets/logo-800.png` (`scripts/icon.cjs`).
2. There, the app `prooftell`: a workspace connection of type Secret (Attio gives it no help text: its field says only
   "Workspace Connection", so the listing and the site say to paste the ProofTell key), and two scopes, Records and Object
   configuration, both Read-write.
3. `npx attio version create` uploads a version; workspaces that installed from a private link move to it
   by themselves, within a minute.
   A private link (the console → the app → ⋮ → Share privately) needs no review and serves 25 workspaces in all, but
   **it ends after two days** (the `exp` in its code; Attio's docs do not say so), so it is never published: the pages
   ask people to write to support@prooftell.com, and each one gets a fresh link (D239). To see an install as a customer
   does: the workspace `prooftell-install-test`, which never ran `attio dev`; it holds the sandbox key named
   "Attio video" and six made-up people (uninstalling the app removes the key).
4. **Publish app** in the console asks for the review of the current version (1.2, in review since 2026-12-24; Attio
   aims to answer within a week; "Cancel review" is on the Versions tab). The listing is what `LISTING.md` says, with its
   four pictures (`assets/listing-1.png` to `-4.png`, rendered by `scripts/listing.cjs`: Attio takes three to seven,
   2960 × 1848, designed, no raw screenshots). A picture's slot in the console takes a file only after a click on its "+".
   The dialog takes a link to a walkthrough video (Loom, YouTube, Vimeo or any public link: install, connection, every
   feature; a marketing video is refused). Ours is `assets/walkthrough.mp4`, kept on Adil's Mac and out of this public
   repo, and unlisted on YouTube (the link is in the root's plan); the root's `tools/film.cjs` films such a page.
5. **Once approved**: the listing's link replaces "ask us for a link" on both pages (`../../web/src/data/integrations.ts`,
   `../../app/src/lib/integrations.ts`, D239); the unlisted video and the sandbox key "Attio video" can go.
