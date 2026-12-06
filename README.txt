# Nova AI

Nova AI is a mobile-friendly Progressive Web App (PWA) starter.

## Current status
- Responsive chat interface and install prompt are included.
- The app sends chat messages to the Cloudflare Worker endpoint configured in `index.html`.
- The service worker provides an offline app shell; live AI replies still require an internet connection and a working server.
- This is **not** a published Google Play Store app.

## Test on Android
1. Host this repository on an HTTPS website.
2. Open the website in Chrome on Android.
3. Use the **Install Nova AI** prompt if it appears, or Chrome's menu > Install app / Add to Home screen.
4. Test a short, non-sensitive message while online.

## Important
- Never put an AI provider API key in browser code or a public repository.
- The configured Worker must validate requests, keep provider keys in server-side secrets, enforce sensible usage limits, and return JSON containing a `reply` string.
- The Worker must allow browser requests from the deployed website using an appropriate CORS policy.
- Do not enter passwords or sensitive personal information into this preview.
- A parent/guardian should help with hosting and any app-store accounts. Google Play publication requires a separate developer account, store assets, policy disclosures, and review.

## Before public launch
- Verify the Worker endpoint and its CORS/security configuration.
- Add a clear privacy policy and contact/support details.
- Test installability, accessibility, error handling, and offline behaviour.
- Configure HTTPS hosting and verify the deployed build on real devices.
- If desired, package the PWA for Google Play and complete the store review process.
