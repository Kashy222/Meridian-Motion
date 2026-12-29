# Meridian Motion — Zero-Code Mobile Client Handover Plan (100% Free)

Goal: Let **Dr. Rutuja & Dr. Aaditya** add, edit, or remove **Patient Reviews**, **Instagram Reels**, and **Blog Guides** straight from their **phones** in under 30 seconds — with **no laptop, no coding, no monthly fees, and no expiring tokens**.

---

## Which Free Tool Should We Use?

| Feature | **Option A: Google Sheets + Forms (Recommended)** | **Option B: Pages CMS (`pagescms.org`)** |
| :--- | :--- | :--- |
| **Cost** | 100% Free forever | 100% Free forever |
| **Works on mobile phone?** | Yes — native Google Sheets app (iOS & Android) | Yes — mobile web dashboard |
| **Learning curve for doctors** | Very easy (like Excel / filling a WhatsApp form) | Easy (clean CMS editor, needs 1-time GitHub login) |
| **Photo upload from gallery** | Yes, via a 1-field Google Form linked to the Sheet | Yes — built straight into the editor |
| **How fast changes go live** | ~5–30 seconds (no rebuild needed) | ~30–60 seconds (auto-triggers Vercel rebuild) |
| **SEO for new blog articles** | Loads via JS after page open (great for reviews & reels; good enough for local clinics) | Full static HTML at build time (best for Google SEO) |
| **Expiring logins/tokens?** | **None.** Their Google Sheet stays owned by their clinic Gmail. | Uses GitHub login |

> **Recommendation:**
> - **Start with Option A (Google Sheets + Forms)** for maximum simplicity and zero maintenance — Dr. Rutuja & Dr. Aaditya never need to touch GitHub or Vercel.
> - **Bonus:** If they later write lots of long SEO-heavy blogs, switching the `Blog` tab to **Option B (Pages CMS)** is straightforward and free.

---

## Option A — Exact Google Sheet Structure (1 Sheet, 3 Tabs)

Create **one** Google Sheet named **`Meridian Motion Website Content`** under the clinic's Gmail account, with **3 tabs**:

### Tab 1: `Reviews`
| Column | Example Value | Purpose |
| :--- | :--- | :--- |
| `Show` | `Yes` or `No` | Set `No` to instantly hide/remove a review without deleting it |
| `Name` | `Pratik Mhatre` | Patient's name or initials |
| `Location` | `Kalyan` | Area/locality (e.g., `Khadakpada`, `Dombivli`) |
| `Review` | `Excellent physiotherapy experience...` | The full patient review text |
| `Featured` | `Yes` or `No` | Optional: `Yes` shows on homepage too (latest 4 shown) |

### Tab 2: `Reels`
| Column | Example Value | Purpose |
| :--- | :--- | :--- |
| `Show` | `Yes` or `No` | Set `No` to remove a reel |
| `Title` | `Twisted Your Ankle?` | Short headline below/on the card |
| `InstagramURL` | `https://www.instagram.com/reel/...` | Full Instagram Reel or Post link |
| `ThumbnailURL` | `https://...` | Cover image link (uploaded via Form or free image host) |
| `Tag` | `Reel` or `Post` | Small badge label |

### Tab 3: `Blog`
| Column | Example Value | Purpose |
| :--- | :--- | :--- |
| `Show` | `Yes` or `No` | Set `No` to hide/unpublish a guide |
| `Title` | `Back Pain From Long Sitting` | Article headline |
| `Date` | `Dec 2026` | Publish month/year |
| `Category` | `Posture` | Short topic pill (e.g., `Recovery`, `Sports`, `Home Care`) |
| `ReadTime` | `4 min read` | Estimated reading time |
| `CoverImageURL` | `https://...` | Cover image link |
| `Summary` | `Simple desk resets and mobility habits...` | 1–2 line preview shown on card |
| `ArticleBody` | Full article paragraphs (supports plain text / blank lines for paragraphs) | Full post opened when a visitor taps **Read Guide** |

---

## Easiest Mobile Workflow (Doctor's 30-Second Cheat Sheet)

### Adding a New Review (from phone)
1. Open the **Google Sheets** app → open **`Meridian Motion Website Content`** → tap the **`Reviews`** tab.
2. Scroll to the next empty row.
3. Fill in: `Yes` | `Patient Name` | `Location` | `Review text`.
4. Tap the **checkmark (✓)**. Done — live on the website in seconds!

### Removing / Hiding Anything
1. Open the matching tab (`Reviews`, `Reels`, or `Blog`).
2. Change `Show` from **`Yes`** to **`No`** (or delete the row).
3. Tap **checkmark (✓)**. Instantly removed from the site.

### Adding a Photo Easily (No Confusing URLs)
Create **3 simple bookmark links** on the doctors' phone home screen using **Google Forms** connected directly to the same Sheet:
- **Add Review** form (Name, Location, Review text)
- **Add Reel** form (Title, Instagram Link, Upload Screenshot/Thumbnail)
- **Add Blog** form (Title, Category, Summary, Full Article, Upload Cover Photo)

Every time they tap a form link, fill it out, and hit **Submit**, the row automatically lands in the Google Sheet and goes live on the site.

---

## Built-In Safety Net (Website Never Breaks)

When wired into the site (`src/cms.js`):
1. The **hardcoded HTML reviews, reels, and blog guides stay inside the site as fallback content**.
2. On page load, JavaScript fetches the published Google Sheet CSV (zero API key needed, zero rate limits, zero expiry).
3. If the Sheet loads cleanly → it renders the live rows where `Show === "Yes"`.
4. If the user's internet drops or Google Sheets is temporarily slow → the site **gracefully keeps showing the built-in fallback cards** with zero blank gaps or errors.
5. **Languages (`EN / MR / HI`):** Existing built-in cards stay translated via `src/i18n.js`. Any newly added rows written by the clinic show naturally in the language they typed (e.g., English, Marathi, or Hindi).

---

## Setup Steps (Whenever You're Ready to Wire It Up)

1. Create the Google Sheet under the clinic Gmail with the 3 tabs above (`Reviews`, `Reels`, `Blog`).
2. Go to **File → Share → Publish to web** → publish each tab as **CSV** (`Reviews`, `Reels`, `Blog`).
3. Share the 3 published CSV links with me.
4. I will add `src/cms.js` (~90 lines of clean vanilla JS, zero dependencies), wire it into `index.html`, `testimonials.html`, and `blog.html`, test with fallback + live data, and push to GitHub/Vercel.
5. *(Optional)* Bookmark the 3 Google Forms on Dr. Rutuja & Dr. Aaditya's phones for 1-tap photo uploads.

---

## Bonus Tab 4: `Leads` (Automatic WhatsApp Inquiry Logging — 100% Free)

Whenever a visitor submits the **Message us on WhatsApp** form on `contact.html`, the site can silently log their inquiry straight into a **4th tab named `Leads`** inside the **same Google Sheet** (`Timestamp | Name | Service | Notes | Language | Page`) — **before** opening WhatsApp, with zero delay or popup failure!

### 2-Minute One-Time Setup
1. Add a 4th tab named **`Leads`** to your Google Sheet with row 1 headers:
   `Timestamp` | `Name` | `Service` | `Notes` | `Language` | `Page`
2. In the Sheet, click **Extensions → Apps Script** and paste this snippet:
   ```js
   function doPost(e) {
     const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Leads");
     const data = JSON.parse(e.postData.contents || "{}");
     sheet.appendRow([
       data.timestamp || new Date().toISOString(),
       data.name || "",
       data.service || "",
       data.notes || "",
       data.language || "en",
       data.page || "/contact.html",
     ]);
     return ContentService.createTextOutput("ok").setMimeType(ContentService.MimeType.TEXT);
   }
   ```
3. Click **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Copy the generated Web App URL (`https://script.google.com/macros/s/.../exec`) and paste it into `leadWebhookUrl` inside **`src/cms-config.js`**.

> **Safety Net:** If the script URL is empty or temporarily unreachable, the visitor's WhatsApp chat **always opens immediately** — lead logging never blocks or breaks the booking flow.
