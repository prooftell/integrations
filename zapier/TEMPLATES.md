# The Zap templates

Zapier's ready-made workflows with ProofTell in them, shown on our directory page and on the other apps' pages. Made at
https://developer.zapier.com/zap-templates, signed in as the developer account (a template is edited only by the account
that made it), which shows each one's state. Zapier reviews each one, within minutes to a day. Their rules:
https://docs.zapier.com/integrations/publish/zap-templates. No Webhooks, Code, Formatter, Paths or Looping steps.

Every description ends with the same note, in italics:
*Note: A ProofTell account and its API key are required. Checks are charged from the account's balance.*

A field marked "at setup" is left empty: it depends on the user's own form, sheet or channel.

In the editor, a mapped field is typed as `{{<step id>__<field>}}` (the step's id is in the address when it is open;
`{{1__field}}` is refused) and must show the sample's value. A template in review or public is edited only after
"Revert to Draft". After a submission, wait for the save before leaving the page.

## 1. Send Slack messages for new Shopify orders that ProofTell finds risky

A fraudulent order costs both the goods and the payment. This automation assesses the customer's details on every new
Shopify order with ProofTell, and sends a message to a Slack channel when the verdict is review or deny. Your team sees
the score and can check the order before it ships.

| Step | App and event | Fields |
|---|---|---|
| 1 | Shopify, New Order | |
| 2 | ProofTell, Assess the Risk of an Identity | Phone, email and billing country from the order (`phone`, `email`, `billingAddress__countryCodeV2`); reference: the order's name. No IP: Shopify's sample order has none |
| 3 | Filter | Verdict is not `allow` |
| 4 | Slack, Send Channel Message | Channel at setup; text: the order, the score, the verdict |

## 2. Send Slack messages for new Stripe customers that ProofTell finds risky

Risky sign-ups are easier to handle before the first dispute. This automation assesses the email address and phone
number of every new Stripe customer with ProofTell, and sends a message to a Slack channel when the verdict is review or
deny. Your team knows which accounts to look at first.

| Step | App and event | Fields |
|---|---|---|
| 1 | Stripe, New Customer | |
| 2 | ProofTell, Assess the Risk of an Identity | Phone, email and country from the customer (`phone`, `email`, `address__country`); reference: the customer's id |
| 3 | Filter | Verdict is not `allow` |
| 4 | Slack, Send Channel Message | Channel at setup; text: the customer, the score, the verdict |

## 3. Add new Facebook Lead Ads leads to Google Sheets with a ProofTell email check

Leads with a mistyped or invented email address waste follow-up time. This automation verifies the email address of
every new Facebook Lead Ads lead with ProofTell, then adds the lead and the result to a Google Sheets spreadsheet as a
new row. Your team starts with the addresses that can receive mail.

| Step | App and event | Fields |
|---|---|---|
| 1 | Facebook Lead Ads, New Lead | Page and form at setup |
| 2 | ProofTell, Verify an Email Address | Email from the lead (`EMAIL`) |
| 3 | Google Sheets, Create Spreadsheet Row | Spreadsheet and columns at setup |

## 4. Add Mailchimp subscribers from new Typeform entries after a ProofTell email check

Addresses that bounce hurt every campaign sent after them. This automation verifies the email address in every new
Typeform entry with ProofTell, and adds it to a Mailchimp audience only when it is deliverable. Your audience grows with
people who receive what you send.

| Step | App and event | Fields |
|---|---|---|
| 1 | Typeform, New Entry | Form at setup |
| 2 | ProofTell, Verify an Email Address | Email at setup (the form's question) |
| 3 | Filter | Deliverable is true |
| 4 | Mailchimp, Add/Update Subscriber | Audience at setup; email from step 2 |

## 5. Update new Google Sheets rows with ProofTell phone number details

A list of phone numbers says little until you know which ones are valid and which are mobiles. This automation looks up
the phone number in every new Google Sheets row with ProofTell, then updates the row with its validity, line type and
country. The sheet is ready to call or text from.

| Step | App and event | Fields |
|---|---|---|
| 1 | Google Sheets, New Spreadsheet Row | Spreadsheet at setup |
| 2 | ProofTell, Look Up a Phone Number | Phone at setup (the column); level: line type |
| 3 | Google Sheets, Update Spreadsheet Row | Spreadsheet, row and columns at setup: the row is step 1's Row Number, which the editor does not keep while no spreadsheet is chosen |

## 6. Get Slack messages for new completed ProofTell files

A large file takes a while to check, and nobody wants to keep looking. This automation sends a message to a Slack channel
whenever a new ProofTell file completes, with its name and its number of rows. Your team downloads the results as soon as
they are ready.

| Step | App and event | Fields |
|---|---|---|
| 1 | ProofTell, File Completed | |
| 2 | Slack, Send Channel Message | Channel at setup; text: the file's name, its rows |
