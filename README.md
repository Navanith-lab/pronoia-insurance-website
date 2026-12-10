# Pronoia Insurance Marketing – Dynamic Website

React (Vite) frontend + Node.js serverless API on Vercel. No database needed.

## Features
- Live premium calculator (Term / Health / Accident) – computed by `/api/quote`
- Hero quick-estimate slider, "Find My Cover" 3-question planner
- Solutions tabs loaded from `/api/plans` (Personal, Business, General Planning, Loans)
- Free-quote, callback and job-application forms with validation + reference IDs
- Chat assistant (`/api/chat`), WhatsApp button, animated stats (`/api/stats`)
- Careers from `/api/careers`, searchable FAQ, IRDAI fraud banner, fully mobile-responsive

## Save leads to Google Sheets (optional, for trial)
1. Create a Google Sheet with tabs: `Quotes`, `Callbacks`, `Careers`.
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
`npm install && npm run dev` (or `vercel dev` to run the API too).

## Run on your Mac
Double-click **Start Website.command** (first run installs packages), then open http://localhost:5173.
Or in Terminal: `npm install && npm run dev`.

## Deploy
Import this repo in Vercel (framework: Vite). The `/api` folder deploys as serverless functions automatically.
