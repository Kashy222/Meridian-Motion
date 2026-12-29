# Meridian Motion — Complete Client Handover Checklist (100% Free)

Everything on the website is already built, live-wired, and mobile-ready. Only these **one-time account-owner steps** remain so **Dr. Rutuja & Dr. Aaditya** own 100% of their data forever under the clinic's official Gmail.

---

## 1. Transfer Google Sheet Ownership to the Clinic (2 min)

**Sheet link:** `https://docs.google.com/spreadsheets/d/1VVqv_Q8r27vK0lZCM9vWuYvboTTWhbC7lhm3KNNEXqU/edit`

1. Open the Sheet → click **Share** (top right).
2. Add the clinic's official Gmail ID as **Editor** → click **Send**.
3. Open **Share** again → click the dropdown beside the clinic's Gmail → select **Transfer ownership** *(confirm)*.
   - *(Note: The Sheet link & ID stay **identical**, so `Reviews`, `Reels`, and `Blog` continue syncing to the website with zero downtime!)*
4. Change **General access** from `Anyone with the link → Editor` to **`Anyone with the link → Viewer`**.
   - Visitors/site can still read live content; **only the doctors** can edit rows.
5. *(Optional)* Remove yourself from the Sheet once confirmed.

---

## 2. Activate Automatic WhatsApp `Leads` Logging (2 min — Do *After* Transfer)

Have the **clinic's Gmail** do this once so the script runs under their own account:

1. Open the Google Sheet → click **Extensions → Apps Script**.
2. Replace everything in the editor with this snippet and click **Save**:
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
   - **Execute as:** `Me` *(clinic Gmail)*
   - **Who has access:** `Anyone`
4. Authorize when Google asks (click *Advanced → Go to project* if it shows an unverified personal script notice).
5. Copy the generated **Web app URL** (`https://script.google.com/macros/s/.../exec`) and paste it into `leadWebhookUrl` inside **`src/cms-config.js`** (then push/redeploy once).

---

## 3. Doctors' 30-Second Phone Cheat Sheet (Daily Use)

**One-Time Google Drive Folder (Do Once — Never Expires!):**
1. Create one folder in the clinic's Google Drive named **`Website Reel Covers`**.
2. Set that folder's **General access** to **`Anyone with the link → Viewer`**.
3. Whenever you want to add a Reel cover or Blog photo from your phone:
   - Upload the photo from your gallery into **`Website Reel Covers`**.
   - Tap **`⋮` → Copy link** on the photo.
   - Paste that Drive link directly into **`ThumbnailURL`** (or **`CoverImageURL`** for Blog).
   - *The website automatically converts it into a fast, permanent image — **never** copy raw image addresses from Instagram because Instagram expires them after 1–2 days!*

Install the free **Google Sheets** app on your phone and open **`Meridian Motion Website Content`**:

- **Add a Patient Review:** Open `Reviews` tab → next empty row → type `Yes` | `Name` | `Area` | `Review text` | `Yes` → tap **✓**.
- **Add / Update an Instagram Reel:** Open `Reels` tab → paste the reel/post link (from Instagram *Share → Copy Link*) in `InstagramURL` and the Google Drive link in `ThumbnailURL` → tap **✓**.
- **Add a Blog Guide:** Open `Blog` tab → fill `Yes` | `Title` | `Date` | `Category` | `ReadTime` | `CoverImageURL` *(Google Drive link)* | `Summary` | `ArticleBody` → tap **✓**.
- **Hide / Remove Anything:** Change `Show` from **`Yes`** to **`No`**. Live in seconds!
- **View Incoming Leads:** Open the **`Leads`** tab anytime to see every WhatsApp form inquiry with timestamp, name, service, notes, and language (`en` / `mr` / `hi`).

---

## 4. Free Local SEO Handover (One-Time Setup)

**Already built into the website ✅**
- Local `<title>` & `<meta name="description">` targeting **Khadakpada, Kalyan (W)** on all 8 pages
- `Aditya` → **`Aaditya`** typo fixed
- WhatsApp / Social preview cards (`og:*` + `twitter:*`)
- Google `MedicalClinic` schema (`index.html`) + `FAQPage` schema (`faq.html`)
- `robots.txt`, `sitemap.xml`, and canonical links on all 8 pages

**Client One-Time Actions (100% Free)**
1. **Google Business Profile** (`google.com/business` — *biggest local ranking factor*):
   - Primary category: `Physical therapy clinic`
   - Exact address: `306, 3rd Floor, 9 Square Apartment, Sai Chowk, near Khadakpada Circle, Kalyan (W) 421301`
   - Exact phone: `+91 90822 77978`
   - Hours: Mon–Sat, `9:00 AM – 1:30 PM` & `3:00 PM – 8:00 PM`
   - Upload real clinic & doctor photos (`dr-rutuja.jpg`, `dr-aaditya.jpg`, reception, treatment area).
   - Share your direct Google Review link on WhatsApp after happy patient visits and reply to every review.
2. **Google Search Console** (`search.google.com/search-console`):
   - Add the live website domain (`https://meridian-motion.vercel.app` or your future custom domain `https://meridianmotion.in`).
   - Submit **`/sitemap.xml`** and click **Request Indexing** for the homepage.
3. **Free Directories** (exact same Name, Address, Phone): **Justdial**, **Practo**, **Lybrate**, **Bing Places**.
4. **Instagram Bio:** Put the live website link in `@meridianmotion9`'s bio.

---

## 5. Optional Later Upgrades (Whenever Ready)
- **Custom Domain (`meridianmotion.in`):** Connect in Vercel → update the base URL in `robots.txt`, `sitemap.xml`, and `<link rel="canonical">` / `og:*` tags (1-minute find-replace).
- **Direct Reel Links:** Replace the 4 `https://instagram.com/meridianmotion9` URLs in the Sheet's **`Reels`** tab with the exact post/reel URLs.
- **Real Review Localities:** Update the 4 localities in the Sheet's **`Reviews`** tab if any need changing.
