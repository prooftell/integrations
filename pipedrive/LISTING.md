# The Pipedrive listing

What goes into the public app's form in Pipedrive's Developer Hub, tab by tab, saved there as a draft. Once it is sent for
review, no field can be changed until the answer. The app itself is the api's and the dashboard's: nothing to build here.

## Basic info

| Field | Value |
| --- | --- |
| Name | ProofTell for Pipedrive (Pipedrive allows a name once, and the private app is "ProofTell") |
| Callback URL | https://api.prooftell.com/integrations/pipedrive/marketplace/callback (Pipedrive tells the same address of an uninstall, so it is the api's; it sends the person on to the dashboard) |
| Let admins add this app to their team | Off |

## Access scopes, and why (200 characters each)

- **Contacts: Full access** — Reads the phone numbers and emails of the people the user picks, or of all of them, to check
  them. Writes the results on those people, in ProofTell's own fields. No other data is changed or deleted.
- **Contact Fields: Full access** — Creates the "ProofTell" person fields that hold the results, the first time results are
  saved, and looks them up after that. No other field is created, changed or deleted.

## App extension: a link

| Field | Value |
| --- | --- |
| Name | Check with ProofTell |
| Description | Opens the selected people in ProofTell: choose the phone and email checks, see the price, then save the results on each person. |
| URL | https://app.prooftell.com/integrations/pipedrive/people |
| Places | Person details, People list |

## Onboarding for users

Four blocks (title 70 characters, text 200, picture 9:5 under 300 KB, no border: the form adds one), then the guide's
link as the article:
https://prooftell.com/integrations#pipedrive

1. **Select people and choose Check with ProofTell** — Contacts → People → tick the people to check → open the ⋯ menu →
   Check with ProofTell. For one person, use the ⋯ menu on their page. (`assets/onboarding-1.png`)
2. **Pick the checks and see the price first** — ProofTell opens with your people. Choose the phone and email checks. The
   price is shown before you run them, and is charged from your ProofTell balance. (`assets/onboarding-2.png`)
3. **Save the results to Pipedrive** — When the check is complete, click Write results to Pipedrive. Each result is saved on
   its person. This step is free. (`assets/onboarding-3.png`)
4. **Filter your people by the results** — Every person checked has ProofTell fields: phone valid, line type, email result
   and more. Use them in filters, list columns and reports. (`assets/onboarding-4.png`)

## General info

| Field | Value |
| --- | --- |
| Built by | ProofTell |
| Categories | Qualify my leads; Automate my pipeline and data |
| Icon | `../attio/assets/logo-800.png` |
| Pictures | `assets/prooftell-pipedrive-integration-1.png` to `-4.png` (`scripts/listing.cjs`) |

**Short summary** (150): ProofTell checks the phone numbers and emails of your people in Pipedrive, so you call numbers that
work and write to mailboxes that exist.

**Full description** (1,500):

```md
**Know who you can reach before you call or write.**

The ProofTell-Pipedrive integration checks the phone numbers and email addresses of your people, and saves the results on each person, in fields you can filter and sort.

**What you learn about each person**
- Phone: whether the number is valid, its country and its line type (mobile, fixed line, VoIP). You can also ask for the current carrier, and whether the line is on the network.
- Email: whether the mailbox is deliverable, risky or undeliverable, and why.
- The day of the check.

**How it works**
- Select people in your list, or open one person, and choose Check with ProofTell. You can also check all your contacts at once from the ProofTell dashboard.
- Pick the checks. The price is shown before anything runs.
- Save the results to Pipedrive in one click.

**What teams use it for**
- Sales: call the numbers that work first.
- Marketing: leave out the addresses that would bounce.
- Operations: clean an imported list before anyone works on it.

**Good to know**
- ProofTell writes only to its own fields. Nothing else is changed or deleted.
- It uses at most half of your daily API allowance, so your other apps keep working. A larger list goes on by itself the next day.
- The phone numbers and emails you choose to check are sent to ProofTell. Each check is charged from your ProofTell balance.
```

## Setup and installation (1,500)

```md
You need a ProofTell account with a balance, and to be an administrator in Pipedrive: ProofTell reads the people you can see and adds its own fields.

1. **Create your ProofTell account** at https://app.prooftell.com/sign-up, verify your email address, then add funds in Billing. If you have an account, go to step 2.
2. **Install ProofTell** from this page and allow the access. You arrive in the ProofTell dashboard.
3. **Choose the organization** your Pipedrive company joins, then confirm. It takes the owner, an admin or a developer of that organization.
4. **Select people.** In Pipedrive, go to Contacts → People, tick the people to check, open the ⋯ menu and choose Check with ProofTell. To check everyone, go to Developers → Integrations in ProofTell and choose Check all contacts.
5. **Pick the checks**, look at the price and run them.
6. **Save the results.** When the check is complete, click Write results to Pipedrive. The first time, this adds the ProofTell fields to people.

To stop, disconnect the company in ProofTell under Developers → Integrations, or uninstall the app in Pipedrive. The fields and the results in them stay yours.
```

## Support and legal info

| Field | Value |
| --- | --- |
| Website | https://prooftell.com/integrations?utm_source=pipedrive&utm_medium=integration |
| Terms of service | https://prooftell.com/terms |
| Privacy notice | https://prooftell.com/privacy |
| Support email | support@prooftell.com |
| Pricing page | https://prooftell.com/pricing |
| Support URL | https://prooftell.com/contact |
| Documentation | https://prooftell.com/integrations#pipedrive |

## App review info (seen by the reviewers only)

| Field | Value |
| --- | --- |
| Main contact email | The account's owner gives it; after **Send to review**, Pipedrive writes to it, and the review starts once its link is opened; the answer arrives there too |
| Use case (350) | Sales teams lose time on numbers that don't work and emails that bounce. ProofTell checks the phones and emails of the people they select in Pipedrive, or of all of them, and saves the result on each person: valid or not, line type, deliverable or not, and why. They then filter on it and contact the people they can reach. |
| Test credentials (350) | Demo account: sign in at https://app.prooftell.com with *email*, password: *password*. It has a balance, so checks run for real. Install the app, choose the organization "Pipedrive review", then Connect Pipedrive. In Pipedrive: Contacts → People, tick people, ⋯ → Check with ProofTell. (Both go in the form only, never in this public repo.) |
| Installation flow recording | The link of the video below, unlisted |
| Company, legal address, contact person | The account's owner gives them |
| Developer Partner Agreement | The account's owner accepts it |

## The review's video

Filmed in production on 2026-12-24 with the root's `tools/film.cjs`: 2 min 49 s, in English, with captions and no voice, the waits cut.
`assets/walkthrough.mp4`, kept on the Mac and out of this public repo, and unlisted on YouTube (the link is in the root's plan). Pipedrive asks to
see the permissions explained, the installation, the key functions and the uninstallation. The people are made up.

| # | On screen | Caption |
| --- | --- | --- |
| 1 | The app in Pipedrive, then Install | ProofTell checks the phone numbers and emails of your people in Pipedrive |
| 2 | The consent page, on Contacts | Contacts: Full access. We read the phones and emails you choose, and write the results on those people |
| 3 | The consent page, on Contact fields | Contact fields: Full access. We add the ProofTell fields that hold the results. No other field is touched |
| 4 | Cancel on the consent page, then the dashboard | Cancel connects nothing, and says so |
| 5 | Install again, Allow and Install | Allow the access, and ProofTell opens |
| 6 | The organization, then the company's name, Connect Pipedrive | Choose the organization your company joins. Check the company's name, then connect. Connected. Pipedrive is now on the Integrations page |
| 7 | Pipedrive's guide to the app; then People, three ticked, ⋯, Check with ProofTell | In Pipedrive, a short guide opens the first time. Select people, open the ⋯ menu and choose Check with ProofTell |
| 8 | Read these people; the checks and the total | ProofTell opens with the people you selected. Reading them is free. Pick the checks. The price is shown before anything runs |
| 9 | The run, then its results | Each phone and email is checked for real |
| 10 | Write results to Pipedrive, until it says saved | One click saves the results. This step is free |
| 11 | The people's list with ProofTell columns | The answers are on your people, in ProofTell's own fields. No other field was changed |
| 12 | A person's page, on the ProofTell fields | On a person's page too, with the reason and the date of the check |
| 13 | Developers → Integrations, Disconnect, confirm | Disconnecting in ProofTell ends our access at once |
| 14 | Pipedrive's installed apps, without ProofTell | Pipedrive no longer lists the app |
| 15 | Installed again, then Tools and apps → Installed apps → ProofTell for Pipedrive → Uninstall | Installed again. This time, we uninstall it in Pipedrive |
| 16 | Developers → Integrations, no Pipedrive | ProofTell hears of it and ends the connection. The results stay on your people |
