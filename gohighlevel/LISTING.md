# The GoHighLevel marketplace listing

What goes into the listing of the production app (ProofTell, 6aedd79314f3ff12d05de224) and into its review, set with
the `ghl` CLI from `production/` (`ghl app basic-info`, `profiles`, `support`, `media upload`, `review-details`;
`ghl app validate --remote` says what is missing) and submitted with `ghl app publish`, on Adil's yes. A draft until
then: nothing here is public. The words follow the workspace's plan (`../../plans/2026-10-31-integrations.md` §7.7) and
the voice of the design system; no price (D38), the levels' provider never named (D68), and **the platform never named
in the text**: the app is white-label friendly, so an agency's customer reads it under the agency's own brand.

## Before submitting

- **Production has the app**, on request until the review (D274): the api's production secret holds its keys, the four
  actions are published there, one ran in a workflow of the sandbox sub-account, and an uninstall there ended the
  connection. Still to make in production: a live connection and a check of contacts, once the dashboard is deployed.
- **Every permission is shown in use**, which is what the second video is for: the five of the table below. A sixth,
  `workflows.readonly`, served nothing and is gone from the api's list and from staging's app (1.1.0), where the
  actions still list and run without it; **production's app still allows it**: taken out of `production/ghl-app.json`
  and pushed before the review.
- **Two videos**, as links: the whole path end to end, and why each permission is asked. Filmed as Attio's were (D274).
- **A reviewer's access**: a ProofTell account with a balance, its sign-in given in the review's details alone.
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
| Website, documentation | `https://prooftell.com`, `https://prooftell.com/integrations#sub-account` (the guide's section, to write: its address does not carry the platform's name) |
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

## Preview images (up to nine; none is made yet)

1. A workflow with "Look up a phone number" and its outputs in the next step.
2. An If/Else on the email's verdict.
3. The dashboard's Integrations page with the sub-account connected.
4. The file of all contacts with the estimate before the run, and what a save sets off.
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
| End-to-end video | to film: connect from the dashboard, a workflow with two actions run on a contact, Check all contacts, the save, the fields on a contact |
| Permissions video | to film: the table above, each permission at the moment it serves |
| Test credentials | the reviewer's ProofTell account (in the review's details, never here) |
| Notes (at most 500 characters) | ProofTell is a paid verification service: the app is free and needs a ProofTell account, whose prepaid balance pays each check; the test account has a balance. Connect the sub-account from Integrations in the ProofTell dashboard, or install from here and sign in. A sandbox connection returns simulated results at no cost. |
