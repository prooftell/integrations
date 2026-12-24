# The Attio listing

What goes into the app's page in Attio's App Store, saved as a draft in the developer console (App listing). Each text is
100 to 3,000 characters.

| Field          | Value                                                                      |
| -------------- | -------------------------------------------------------------------------- |
| Name           | ProofTell                                                                  |
| Tagline        | Phone, email and IP checks, and one risk score                             |
| Category       | Data and enrichment                                                        |
| Website        | https://prooftell.com/?utm_source=attio&utm_medium=integration             |
| Documentation  | https://prooftell.com/integrations#attio                                   |
| Support        | support@prooftell.com                                                      |
| Terms, privacy | https://prooftell.com/terms, https://prooftell.com/privacy                 |
| Logo           | `assets/logo-800.png`                                                      |
| Pictures       | `assets/listing-1.png` to `listing-4.png` (`scripts/listing.cjs`)          |

## Overview

ProofTell checks the phone numbers and email addresses of your people in Attio, so you call numbers that work and write
to mailboxes that exist. Select people and choose Check with ProofTell: whether the phone number is valid, its line type
and country, and whether the email address is deliverable are saved on each person, with the reason and the day of the
check. Filter and sort on them like any other field.

In workflows, four steps check a phone number, an email address or an IP address, or score the three together from 0 to
100 with a verdict (allow, review, deny) and its reasons.

## How it works

Check people in bulk: select them in a list or a view, choose Check with ProofTell, and pick phone numbers, email
addresses or both. The dialog says how many will be checked before anything runs. The app adds its fields to people the
first time, then saves each result on the person.

Check in a workflow: add a ProofTell step, give it a value from an earlier step, and branch on its answer. For example,
when a person is created, verify the email address and flag the ones that are not deliverable.

The phone numbers, email addresses and IP addresses you choose to check are sent to ProofTell. Each check is charged from
your ProofTell balance. The sandbox is free: it answers with simulated results.

## Configure

Create a key in the ProofTell dashboard, under Developers → Integrations, and name it Attio. A key that starts with
pt_test_ is the free sandbox: its answers are simulated and always the same. A key that starts with pt_live_ spends the
balance of your ProofTell account.

In Attio, install ProofTell, then open Settings → Apps & integrations → ProofTell and paste the key as the workspace
connection. One key serves the whole workspace.

In a workflow, put a condition before a ProofTell step where a person may have no phone number or email address: Attio
stops a run that hands a step an empty value.

## Why each scope

- `record_permission:read-write`: reads the phone number and the email address of the people you select, and saves the
  results on them.
- `object_configuration:read-write`: adds ProofTell's six fields to people, the first time.
