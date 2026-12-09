# Jovanie Montajes portfolio

Static HTML/CSS/JS, no build step. Open index.html to run locally; deploy the folder on Vercel.

- Contact rows: edit `CHAT` at the top of script.js. Messenger, WhatsApp and Viber rows appear once you fill in the value (leave empty to hide).
- Design rules: DESIGN.md. Screenshots: `python3 scripts/screenshot.py`.

## Security headers
`vercel.json` sets a strict Content-Security-Policy (no inline scripts), X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy and limits CORS to the site's own address. Because of the CSP, never add inline `<script>` blocks or `onclick=` attributes: put code in a `.js` file. If you add a custom domain, update the `Access-Control-Allow-Origin` value in `vercel.json`.

## Contact details
The email and phone are built in `script.js` and `resume.js` so bots reading the HTML do not collect them. Edit them there, not in the HTML.
