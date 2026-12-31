# ProofTell integrations

The connectors that put ProofTell's checks inside the platforms teams already use. Each one runs on its platform
and takes a ProofTell API key (`pt_live_…`, or `pt_test_…` for the free sandbox); nothing of a customer's is stored
here or by us. The CRMs connected from ProofTell's dashboard are the exception (HubSpot, Pipedrive, Zoho CRM, Mailchimp; D190): OAuth apps whose
backend is ProofTell's api, which keeps each connected account's tokens, encrypted (D192); a folder here holds what their platform takes as files, and Zoho
CRM and Mailchimp need none. The four actions are the same everywhere — look up a phone number, verify an email address, look up an
IP address, assess the risk of an identity — on the public API (https://prooftell.com/docs). How each is published and
where it stands: its folder's `README.md` and the table of `CLAUDE.md`.

| Folder | What | Where it goes |
|--------|------|---------------|
| `zapier/` | The Zapier integration (zapier-platform-cli) | Zapier's app directory |
| `n8n-nodes-prooftell/` | The n8n community node, an npm package | npm, then n8n's verified community nodes |
| `make/` | The Make custom app, as files | Its invite link, on prooftell.com/integrations |
| `power-platform/` | The Power Platform independent-publisher connector | `microsoft/PowerPlatformConnectors` by PR |
| `node-red/` | The Node-RED node, an npm package | npm, then Node-RED's Flow Library |
| `mcp/` | The MCP server, an npm package (stdio) | npm, then the official MCP Registry |
| `activepieces/` | The Activepieces piece, an npm package | npm; their own repository takes no outside piece today |
| `windmill/` | The Windmill resource type and scripts | Windmill's Hub |
| `postman/` | The Postman collection, generated from the api's OpenAPI | Postman's API Network |
| `attio/` | The Attio app (App SDK): four workflow steps, and a check of the selected people saved on them | Attio's App Store |
| `hubspot/` | The HubSpot app, two developer projects (production, staging) generated from one definition: OAuth and four workflow actions on ProofTell's own backend | HubSpot's marketplace |
| `pipedrive/` | The Pipedrive app's listing: its form, its pictures | Pipedrive's marketplace, once approved |
| `gohighlevel/` | The GoHighLevel app's workflow actions, not released | GoHighLevel's marketplace, later |
