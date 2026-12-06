# Nova AI

Nova AI is a mobile-friendly Progressive Web App (PWA) with a Cloudflare Workers AI backend starter.

## What is included
- Responsive chat interface and install prompt.
- `worker.js`: server-side AI endpoint with Nova's professional system instructions.
- `wrangler.toml`: Cloudflare Workers AI binding configuration.
- `sw.js`: offline app shell.
- The AI model runs on the server through Cloudflare Workers AI; no model key is placed in the browser.

## Connect the AI backend
1. In Cloudflare, open the Worker named `nova-ai-api` (or create it if it does not exist).
2. Deploy the contents of `worker.js` as the Worker script.
3. Add a Workers AI binding named `AI`. The included `wrangler.toml` shows the same binding for Wrangler-based deployment.
4. Set `ALLOWED_ORIGIN` to the exact HTTPS origin of the deployed Nova website, with no trailing slash. The wildcard in the starter config is for initial testing only; replace it before public launch.
5. Confirm that the website's API URL in `index.html` points to this Worker.
6. Test with a short, non-sensitive message.

The Worker currently uses Cloudflare's `@cf/google/gemma-4-26b-a4b-it` model. Model availability and account limits depend on Cloudflare's current catalogue and account settings.

## Test on Android
1. Host the website on HTTPS.
2. Open it in Chrome on Android.
3. Use the **Install Nova AI** prompt if it appears, or Chrome's menu > Install app / Add to Home screen.
4. Test a short message while online.

## Important
- Never put provider credentials in browser code or a public repository.
- The starter backend validates request format and message length, but it still needs production rate limiting, abuse monitoring, and testing before public launch.
- The current backend sends only the latest message to the model; it does not yet preserve conversation history between turns.
- Do not enter passwords or sensitive personal information into this preview.
- A parent/guardian should help review hosting, account settings, and any costs before enabling paid services.

## Current status and next steps
- The backend source and AI binding configuration are committed to GitHub, but this does **not** mean they are deployed to Cloudflare.
- The live Worker, website hosting, CORS origin, and model response must be configured and tested.
- Add a privacy policy and contact/support details before public launch.
- Test accessibility, error handling, installability, and offline behaviour on real devices.
- This is not a published Google Play Store app. Store publication is a separate process with account, policy, asset, and review requirements.

## Automated Cloudflare deployment
A GitHub Actions workflow is included at `.github/workflows/deploy.yml`. Its workflow name is **Deploy Nova AI API**. To enable it:

1. In Cloudflare, create an API token with permission to deploy Workers. Keep the token private.
2. In GitHub, open this repository's **Settings → Secrets and variables → Actions**.
3. Add two repository secrets:
   - `CLOUDFLARE_API_TOKEN`: the Cloudflare API token.
   - `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account ID.
4. Open the **Actions** tab and run **Deploy Nova AI API**, or push a change to `worker.js`, `wrangler.toml`, or the workflow file on `main`.
5. Check the workflow run. A successful run means the Worker was deployed; then test the endpoint and confirm the website can receive a reply.

Do not paste API tokens into chat, source files, or public issues. Ask a parent/guardian to help with account permissions and any usage costs. The initial wildcard CORS setting is only for testing; change it to the exact HTTPS website origin before public launch.
