# Connect the Studio Ferns contact form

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
**Studio Ferns → Retry selected email alert** (the menu says Ferns Studio until the renamed Code.gs is deployed as a new version).

## Spam protection (added 2026-12-03)

The Worker refuses an inquiry, before it reaches Apps Script, unless it
carries a valid Cloudflare Turnstile token, the hidden `website` field is
empty and the form was open for at least 3 seconds. Apps Script saves and
emails at most 20 inquiries a day (`DAILY_CAP` in
[Code.gs](../contact-backend/Code.gs)); more get the form's error message.
The Worker refuses every inquiry until `TURNSTILE_SECRET_KEY` is set, so do
steps 1 to 3 before the change that adds it is deployed.

1. In the Cloudflare dashboard, open **Turnstile → Add widget**. Name it
   `Ferns Studio contact`, add the hostnames
   `ferns-studio.ferns-studio.workers.dev`, `studioferns.ca` and
   `www.studioferns.ca`, choose **Widget mode → Managed** and leave pre-clearance off.
   Create it and keep the page open: it shows a **Site Key** and a
   **Secret Key**.
2. Open **Workers & Pages → ferns-studio → Settings → Variables and
   Secrets** (the runtime ones, not under Builds). Add a **Secret** named
   `TURNSTILE_SECRET_KEY` and paste the Secret Key. It must be a Secret:
   `npx wrangler deploy` deletes plain dashboard variables.
3. Under **Settings → Builds → Variables and secrets**, add the **build**
   variable `PUBLIC_TURNSTILE_SITE_KEY` with the Site Key. The site key is
   public; it ends up in the page.
4. In Apps Script, replace the code with the new
   [Code.gs](../contact-backend/Code.gs) and save. Choose **Deploy →
   Manage deployments**, edit the web app, set **Version → New version**
   and **Deploy**. The `/exec` URL stays the same.

To check: a pretend inquiry on the test site shows a small Cloudflare
"Success" box above **Send message**, then **Message sent**, one row and one
email. A direct request without a token gets `400` (no token) or `403`
(a token Cloudflare rejects), and adds no row and sends no email.

For a local test, Cloudflare publishes
[test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/):
site key `1x00000000000000000000AA` always passes, secret
`1x0000000000000000000000000000000AA` always passes and
`2x0000000000000000000000000000000AA` always fails. Put the secret in an
env file outside the repo and run `npx wrangler dev --env-file <file>`
after a build with `PUBLIC_FORM_ENDPOINT=/api/contact` and the test site
key.
