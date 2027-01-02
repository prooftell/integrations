# The GoHighLevel marketplace listing

What goes into the listing of the production app (ProofTell, 6aedd79314f3ff12d05de224) and into its review, set with
the `ghl` CLI from `production/` (`ghl app basic-info`, `profiles`, `support`, `media upload`, `review-details`;
`ghl app validate --remote` says what is missing) and submitted with `ghl app publish`, on Adil's yes. A draft until
then: nothing here is public. The words follow the workspace's plan (`../../plans/2026-10-31-integrations.md` §7.7) and
the voice of the design system; no price (D38), the levels' provider never named (D68), and **the platform never named,
here or anywhere a user of the app looks** (D275): the app is white-label, so an agency's customer meets it under the
agency's own brand. The marketplace's review guidelines (1.2, 2.4, 3.1) cover the listing, the pictures, the videos,
the consent and setup pages and the documentation the listing links to; they allow "your CRM" and "LeadConnector" in
the platform's place, and no logo or look of the platform or of its maker. So the dashboard's card, its connect page
and the api's messages say LeadConnector, and the guide lives at an address and in words without the name.

## Before submitting

- **The draft is filled in** (2027-01-02) from this file, with the CLI: the tagline, the company, the website, the
  categories, the support details and the guide's address, the description, the logo and the five pictures;
  `ghl app validate --remote` passes every check. A change here is set again there the same day.
- **Production has the app**, on request until the review (D274): the api's production secret holds its keys, the four
  actions are published there, one ran in a workflow of the sandbox sub-account, and an uninstall there ended the
  connection. The check of every contact ran there too (2027-01-02), on a live connection of the sandbox sub-account, left in place.
- **Every permission is shown in use**, which is what the second video is for: the five of the table below, which are
  all the api asks for and all both apps allow. A sixth, `workflows.readonly`, served nothing and is gone: the actions
  list and run without it.
- **The demo**, unlisted on YouTube (D279: the review guidelines, 4.1, name Loom, whose free plan takes no uploaded
  file; the marketplace's own tool takes any https link; the links are in the root's plan): the whole path end to end, filmed with the
  root's `tools/film.cjs` from the reviewer's account, the CRM opened at its white-label address
  (`app.leadconnectorhq.com`) so that no frame names the platform. The submission form has a second field, why each
  permission is asked: a short cut of the same scenes, each permission captioned at the moment it serves.
- **A reviewer's access**: a ProofTell account of its own (D276; the root's notes name it, never this repo), with the
  evaluation credit, its sign-in given in the review's details alone.
- **The install page is the white-label one** (`marketplace.leadconnectorhq.com/oauth/chooselocation`): it says "the
  CRM" where the standard address names the platform. The api opens it, and a link sent on request is written on it.
- Billing is **free** (D274): the text says what a check costs and where. External billing is not declared: it cannot
  be undone once the app is live, and an agency cannot resell an app that has it.

## Basic info

| Field | Value |
|-------|-------|
| App name | ProofTell |
| Company | Epic Grove Ltd |
| Tagline (20 to 170 characters) | Verify phone numbers, email addresses and IP addresses in your workflows, and score each contact's risk. |
| Categories (one to three) | data management; workflow automation; lead generation |
| Logo | `../hubspot/assets/listing-icon-800.png` (the mark alone, 800 × 800) |
| Support email | support@prooftell.com |
| Website, documentation | `https://prooftell.com`, `https://prooftell.com/integrations#sub-account` (the guide's section, live; it names LeadConnector, never the platform) |
| Terms, privacy | `https://prooftell.com/terms`, `https://prooftell.com/privacy` |

## Description (300 to 5,000 characters)

ProofTell checks the people in your CRM.

In a workflow, four actions verify a contact's phone number, email address or IP address, or score the three together
as one risk score from 0 to 100 with a verdict (allow, review, deny) and its reasons. Each answer comes back as the
action's outputs, for a later step to save on the contact or an If/Else to act on: send a disposable email to review,
text only the mobile numbers, stop a sign-up that comes from a Tor exit.

To clean the contacts you already have, Check all contacts, in the ProofTell dashboard, reads every contact of the
sub-account that has a phone or an email into a ProofTell file. You choose the checks, see the cost before anything
runs, run it, and save the results on each contact, in custom fields named ProofTell: the line type, the country, the
email's result, the day of the check and more. A save updates the contacts it has a result for, so a workflow of yours
that starts when a contact changes may run then.

What it costs. The app is free to install. It needs a ProofTell account, and each check is paid from that account's
prepaid balance, at the prices on prooftell.com; only a check that returns a result is charged. A sandbox connection is
free: it returns simulated results for the documented test inputs, so a workflow can be built before it spends
anything. Your CRM may charge its own fee for each execution of a marketplace action.

What it reads and writes. Your contacts' phone numbers and email addresses, to check them, and the ProofTell custom
fields on them, to save the results. The sub-account's custom fields, to create its own once and find them again. The
sub-account's name, to show which one is connected. It creates no contact, deletes none, and changes no field but its
own.

## Preview images

Five, `assets/listing-1.png` to `listing-5.png`, drawn by `scripts/listing.cjs` from `scripts/listing.html`, uploaded
with `ghl app media upload <files>` to the listing's one profile (no separate sub-account profile is enabled). The
CLI's rules: 600 to 1000 pixels wide, between 1.5:1 and 1.8:1, under 5 MB, PNG or JPEG, nine at most; they are 960 × 540. The CRM's screens are
redrawn, not captured: a capture would carry the platform's look, which a white-label listing may not show. The logo:
square, 400 to 800 pixels, under 512 KB.

1. The four actions in a workflow's list of actions.
2. An If/Else on the email's result, and what the action returns.
3. The dashboard's Integrations page with the sub-account connected.
4. The file of all contacts before the run: the checks chosen, what a save will do. No price (D38).
5. A contact's ProofTell fields after the save.

## The permissions, and what shows each in use

| Permission | What it is for | Shown by |
|------------|----------------|----------|
| `locations.readonly` | The sub-account's name, at the connection | The Integrations card naming it |
| `contacts.readonly` | Reading the contacts that have a phone or an email, for Check all contacts | The file made from them |
| `contacts.write` | Saving a check's results on each contact | The fields on a contact after the save |
| `locations/customFields.readonly` | Finding the ProofTell fields again, and saying before a run what a save will fill | The estimate's sentence |
| `locations/customFields.write` | Creating the ProofTell fields, once | The fields in the sub-account's settings |

## The review's details

| Field | Value |
|-------|-------|
| End-to-end video | the demo (its scenes below), unlisted on YouTube |
| Permissions video | its short cut, unlisted on YouTube: the table above, each permission at the moment it serves |
| Test credentials | the reviewer's ProofTell account (in the review's details, never here) |
| The demo's scenes | Filmed on 2027-01-02: `assets/walkthrough.mp4` (6 min 04 s) and the permissions cut, `assets/permissions.mp4` (2 min 36 s: scenes 1, 2, 5 and 6), both on the Mac alone (`*.mp4` is ignored here). 1 Install: the install page, its five permissions and four actions, the sub-account chosen. 2 Connect: ProofTell's page, the organization, Live; the card names the sub-account (`locations.readonly`). 3 A workflow: the email action added, its input the contact's email, an If / else on its result and on its error code, a test on a contact, the branch taken in the execution log. 4 An error: the same test on a contact with no email; the step answers with an error code and does not fail. 5 Check all contacts: the file made from the contacts (`contacts.readonly`), the checks chosen, the cost and what a save will fill (`locations/customFields.readonly`), the run. 6 Save the results: Write results (`locations/customFields.write`, `contacts.write`), a later save writing the same fields; in the CRM, ProofTell's fields on a contact. 7 Disconnect on the card; the workflow's step then answers with an error code. 8 Uninstall in the CRM's installed apps. Each scene is one short script run against the filming browser, tried off camera first, every word on screen read; the captions say "your CRM" or LeadConnector |
| Notes (at most 500 characters) | ProofTell is a paid verification service: the app is free and needs a ProofTell account, whose prepaid balance pays each check; the test account has a balance. Connect the sub-account from Integrations in the ProofTell dashboard, or install from here and sign in. A sandbox connection returns simulated results at no cost. |
