# Connect the Ferns Studio contact form

Start with a private test spreadsheet. Keep **Share → General access**
set to **Restricted**. Use a separate spreadsheet and secret for launch.

1. Open **Extensions → Apps Script** from the test spreadsheet. Replace
   the starter function with everything from [Code.gs](../contact-backend/Code.gs)
   and save.
2. In Apps Script, open **Project Settings → Script Properties** and add
   the following values.

   | Property | Value |
   | --- | --- |
   | `CONTACT_SHEET_ID` | The part of the spreadsheet URL between `/d/` and `/edit`. |
   | `CONTACT_NOTIFY_EMAIL` | The inbox for inquiry alerts. |
   | `CONTACT_SHARED_SECRET` | A random password. Generate one privately with a password manager or run `openssl rand -hex 32` on your own computer. |

3. Choose **Deploy → New deployment → Web app**. Select **Execute as → Me**
   and **Who has access → Anyone** so Cloudflare can reach the app. Approve
   the Google permissions and save the deployment URL ending in `/exec`.
   The Sheet remains restricted. The web app checks its shared password
   before it opens the Sheet. If your Google account does not offer
   **Anyone**, pause here and check the account's Apps Script policy.
4. In the Cloudflare dashboard, open **Workers & Pages → ferns-studio →
   Settings → Variables and Secrets**. Add the following as runtime
   **Secrets**, using the same password you set in Apps Script.

   | Secret | Value |
   | --- | --- |
   | `CONTACT_SCRIPT_URL` | The Apps Script deployment URL ending in `/exec`. |
   | `CONTACT_SHARED_SECRET` | The shared password from step 2. |

   Keep both values out of GitHub, build variables prefixed with
   `PUBLIC_`, and chat. Cloudflare reads them at runtime.
5. On the Cloudflare build settings for the test deployment, set the
   public **build** variable `PUBLIC_FORM_ENDPOINT` to `/api/contact`.
   Keep `npm run build:preview` for the test site and use
   `npx wrangler deploy` as the deploy command so Wrangler reads the repo's
   [configuration](../wrangler.jsonc). The existing assets-only deploy
   command predates this configuration. The Worker and updated form must
   be deployed together.

Send one pretend inquiry on the test site. Look for an **Inquiries** tab,
one row with **Sent** in the last column and an email with the fake
visitor's address in **Reply-To**. Before launch, also verify that a failed
submission preserves the typed message, that a retry creates one row,
and that a failed notification leaves the row in the Sheet. To retry a
failed email alert, reload the Sheet, select a cell on its row and choose
**Ferns Studio → Retry selected email alert**.
