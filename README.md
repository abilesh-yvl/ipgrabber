# ipgrabber

A consent-based IP logging redirect demo. Visitors see a short disclosure and
must choose to continue before their IP is logged and they are redirected to
the official Discord login page.

## Run locally

1. Install Node.js 18 or newer.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm start`.
5. Visit http://localhost:3000.

## Deploy on Railway

1. Push this folder to a GitHub repository named `ipgrabber`.
2. In Railway, create a project and deploy from that GitHub repository.
3. Railway should detect the Node app and run `npm start`.
4. Generate a public domain in the service settings.
5. Check deployment logs for `[CONSENTED VISIT]` entries.

Only log IP addresses with an appropriate notice and lawful basis. Set a short
retention period and restrict access to logs. Proxy configuration can vary by
deployment; verify the recorded address before relying on it.
