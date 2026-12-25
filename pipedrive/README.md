# Pipedrive: the ProofTell app

An OAuth app of ours in Pipedrive's Developer Hub. No code of it is here: the api connects the company, reads its people and
saves the results, and the dashboard holds the pages. This folder keeps what the marketplace's form takes.

- **What it does**: checks all the company's people, or the ones chosen with **Check with ProofTell** in Pipedrive's list
  or on a person's page, then saves the results on each person in ProofTell's own fields, within half of the daily
  allowance that the company's apps share.
- `LISTING.md`: every field of the form, tab by tab, and what the video the review asks for shows
  (`assets/walkthrough.mp4`, on the Mac only).
- `assets/`: the listing's four pictures (2880 × 1800) and the onboarding's four (1440 × 800, under 300 KB). They are drawn
  from made-up people, and show no price.

```sh
NODE_PATH=<a node_modules with playwright> CH=<a Chromium> node scripts/listing.cjs   # scripts/listing.html → assets/
```

## Two apps

| App | Type | Installed from | Callback |
| --- | --- | --- | --- |
| ProofTell | Private, live | Our link, sent to whoever asks at support@prooftell.com | The dashboard's |
| ProofTell for Pipedrive | Public | Pipedrive's marketplace, once approved | The api's, `/integrations/pipedrive/marketplace/callback` |

A connection remembers which app made it: only that app can refresh its tokens or revoke them. A company connected through the
private app stays connected after the public one's approval.

**Connecting staging while the review lasts.** The dashboard's button on staging opens the public app, whose addresses are production's since the review:
Pipedrive answers "Redirect URI doesn't match". Open the private app's own page instead, `https://oauth.pipedrive.com/oauth/authorize` with "ProofTell dev"'s
client id and `https://app.prooftell.dev/integrations/pipedrive/callback` as `redirect_uri`; our page then asks for the organization.

**Its tokens.** The same person and company accepting twice get the same refresh token, and a renewal keeps it; revoking one ends both and takes the app out
of the company (measured on 2026-12-25).

**An uninstall.** Pipedrive sends `DELETE` to the app's callback address, with the app's client id and secret as Basic
authentication and the company in the body. It is one user's uninstall, so the api asks Pipedrive for new tokens and ends the
connection only when it is refused.

## Publishing

1. The form is filled in as `LISTING.md` says; the draft can be installed in our own account only ("Install and test").
2. Before the review: the callback and the action's address are production's, the api and the dashboard are deployed there
   with the app's client id and secret, and an install, a check, a disconnection and an uninstall are proven.
   All were true of the draft sent.
3. **Send to review** locks every field until the answer (sent on 2026-12-24). Pipedrive emails the contact a
   receipt with no link to open, and says the review may take more than 30 days; a person or an AI agent
   tests the app with the test account, so its password and balance stay as they are. A rejection comes by email with its
   reasons, and the app can be sent again. To ask for a person: the address on its "App approval process" page.
4. Once approved the app is "Unpublished" until **Publish**. Then the pages link to its listing in place of "ask us for
   the link".
