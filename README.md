# Pronoia Insurance Marketing – Dynamic Website

React (Vite) frontend + Node.js serverless API on Vercel. No database needed.

## Features
- Insurer-grade hero: rotating offer banner with live prices from `/api/quote`, lead card (Buy New Plan / Existing Customer), DNC consent, "We don't spam"
- "I want to → Proceed" intent bar and trust row
- 12 product tiles from `/api/products` with a product detail drawer
- Premium calculator (`/api/quote`) and "How much cover do I need?" calculator (`/api/cover`)
- "Find my cover" 3-question planner, how-it-works steps, about section, client reviews
- Claim-help form (`/api/claim`), careers with real positions (`/api/careers`), callback form (`/api/contact`)
- Request tracking by reference number (`/api/track`), chat assistant (`/api/chat`), WhatsApp, mobile sticky bar
- Professional line icons (lucide-react), Pronoia brand colours, fully responsive, IRDAI fraud notice and disclaimers
- To show the IRDAI IMF registration number, set `IMF_REG` in `src/Bottom.jsx`

## Save leads to Google Sheets (optional, for trial)
1. Create a Google Sheet with tabs: `Quotes`, `Callbacks`, `Careers`, `Claims`.
2. Extensions → Apps Script, paste:
```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const sh = SpreadsheetApp.getActive().getSheetByName(d.sheet) || SpreadsheetApp.getActive().insertSheet(d.sheet);
  delete d.sheet;
  if (sh.getLastRow() === 0) sh.appendRow(Object.keys(d));
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  sh.appendRow(head.map(h => d[h] ?? ''));
  return ContentService.createTextOutput('ok');
}
```
3. Deploy → New deployment → Web app → Access: Anyone. Copy the URL.
4. Vercel → Project → Settings → Environment Variables: `SHEETS_WEBHOOK_URL` = that URL. Redeploy.

Without it, forms still work (trial mode) and return a reference number.

## Local
`npm install && npm run dev` — the API runs inside the Vite dev server, no extra setup.

## Run on your Mac
Double-click **Start Website.command** (first run installs packages), then open http://localhost:5173.
Or in Terminal: `npm install && npm run dev`.

## Deploy
Import this repo in Vercel (framework: Vite). The `/api` folder deploys as serverless functions automatically.
