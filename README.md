# FitFuel Web

Local preview:

```bash
npm run generate-logo
npm install
npm run dev
```

Then open: http://localhost:3000

## Editing content
Update copy, pricing, FAQs, policies, nav, and WhatsApp messages in:
- `content/site.ts`

## Logo
Run `npm run generate-logo` to create a placeholder `public/fitfuel-logo-v2.png` in environments that do not allow binary files in git.
Replace `/public/fitfuel-logo-v2.png` with the final logo file when available. The site uses `next/image` with quality=100.

## Lead capture → Google Sheets
The lead form posts to `/api/leads`, which forwards to a Google Apps Script webhook if `GOOGLE_SHEETS_WEBHOOK_URL` is set.
Create a Google Sheet named **ff leads** (owned by `lebzantai@gmail.com`) and attach this Apps Script:

```javascript
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheetName = data.sheetName || 'ff leads';
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
  const headers = Object.keys(data);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
  }
  sheet.appendRow(headers.map((key) => data[key] ?? ''));
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

Then deploy as a Web App (execute as you, allow anyone) and set the URL in `.env.local`:

```bash
GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/....../exec"
```
