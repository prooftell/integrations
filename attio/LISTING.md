# The Attio listing

What goes into the app's page in Attio's App Store. Each text is 100 to 3,000 characters.

| Field          | Value                                                                      |
| -------------- | -------------------------------------------------------------------------- |
| Name           | ProofTell                                                                  |
| Tagline        | Phone, email and IP checks, and one risk score                             |
| Website        | https://prooftell.com/integrations?utm_source=attio&utm_medium=integration |
| Documentation  | https://prooftell.com/integrations#attio                                   |
| Support        | support@prooftell.com                                                      |
| Terms, privacy | https://prooftell.com/terms, https://prooftell.com/privacy                 |
| Logo           | `assets/logo-800.png`                                                      |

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

Each check is charged from your ProofTell balance. The sandbox is free: it answers with simulated results.

## Configure

Create a key in the ProofTell dashboard (Developers → Integrations), named after this platform. A `pt_test_` key is the
free sandbox: simulated, deterministic answers. A `pt_live_` key spends the account's balance. In Attio, install
ProofTell, then in Settings → Apps & integrations → ProofTell paste the key as the Workspace Connection. One key serves
the whole workspace.

In a workflow, put a condition before a ProofTell step where a person may have no phone number or email address: Attio
stops a run that hands a step an empty value.

## Why each scope

- `record_permission:read-write`: reads the phone number and the email address of the people you select, and saves the
  results on them.
- `object_configuration:read-write`: adds ProofTell's six fields to people, the first time.
