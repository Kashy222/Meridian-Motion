// Meridian Motion — Simple Google Sheets CMS Configuration
// ---------------------------------------------------------------------------
// 1. Open your Google Sheet ("Meridian Motion Website Content")
// 2. Go to File → Share → Publish to web
// 3. Publish each tab ("Reviews", "Reels", "Blog") as CSV
// 4. Paste the 3 published CSV URLs below (leave empty "" to use built-in cards)
// ---------------------------------------------------------------------------

const SHEET_ID = "1VVqv_Q8r27vK0lZCM9vWuYvboTTWhbC7lhm3KNNEXqU";

export const CMS_CONFIG = {
  reviewsCsvUrl: `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=Reviews`,
  reelsCsvUrl: `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=Reels`,
  blogCsvUrl: `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=Blog`,
  // Optional: paste your Google Apps Script Web App URL to log every WhatsApp
  // booking inquiry directly into the "Leads" tab of the same Google Sheet.
  leadWebhookUrl: "https://script.google.com/macros/s/AKfycbzxUQCqRzz_W-W45m3bHadg0pkzTPrwsCJGaWcYP5QZnlRJw74o0dfSRj2nF690WtT0LA/exec",
};
