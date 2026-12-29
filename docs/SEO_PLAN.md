# Meridian Motion — Beginner-Friendly Free Local SEO Plan

**Goal:** Help people searching *"physiotherapist in Kalyan"*, *"physio in Khadakpada"*, *"dry needling Kalyan West"*, *"home visit physio Kalyan"*, and *"sports physio near me"* find **Meridian Motion** easily — **100% free, zero paid ads, zero SEO jargon**.

**Status:** Drafted & ready. When you say *"implement the website SEO"*, I will execute **Part 1** directly across the codebase.

---

## Plain-English Truth About Clinic SEO
When someone searches *"physio in Khadakpada"* on Google, Google shows:
1. **The Google Map Pack (top 3 local clinics)** — driven **~70%** by your free **Google Business Profile** (reviews, photos, exact address, hours, category).
2. **Regular website links below the map** — driven by your **website SEO** (titles, descriptions, speed, clear local info, structured data).

You need **both** — and **both are 100% free**.

---

## Part 1 — Website SEO (I Do This for You, 100% Free)

### 1. Fix `<title>` & `<meta name="description">` on All 8 Pages
Right now **none** of the inner pages mention `Khadakpada` or `Kalyan West` in their `<title>`, and `index.html` line 9 has single-`a` `Aditya`. Every page should get a natural, human-readable title (under ~60 chars) and description (under ~155 chars):

| Page | Suggested `<title>` |
| :--- | :--- |
| `index.html` | `Meridian Motion \| Physiotherapist in Khadakpada, Kalyan (W)` |
| `about.html` | `About Dr. Rutuja & Dr. Aaditya \| Meridian Motion, Kalyan (W)` |
| `services.html` | `Physiotherapy Services in Kalyan (W) \| Meridian Motion` |
| `service-details.html` | `Home Visit Physiotherapy in Khadakpada & Kalyan \| Meridian Motion` |
| `testimonials.html` | `Patient Reviews \| Meridian Motion Physiotherapy, Kalyan` |
| `blog.html` | `Pain, Injury & Recovery Guides \| Meridian Motion, Kalyan` |
| `faq.html` | `Physiotherapy FAQs \| Meridian Motion, Khadakpada, Kalyan` |
| `contact.html` | `Book Appointment \| Meridian Motion, Khadakpada, Kalyan (W)` |

- Also fix `Aditya` → **`Aaditya`** in `index.html` line 9 meta description.

### 2. Add WhatsApp / Social Link Preview Tags (Open Graph)
In India, patients constantly share clinic links on **WhatsApp**. Adding `og:title`, `og:description`, `og:image` (using `clinic-reception.jpg`), and `og:url` ensures every shared link displays a clean photo card with the clinic name instead of a bare blue link.

### 3. Add Google "Business Card" Code (`MedicalClinic` JSON-LD)
Hidden structured data in `index.html` that tells Google verbatim:
- **Clinic Name:** Meridian Motion Physiotherapy & Sports Rehabilitation
- **Address:** 306, 3rd Floor, 9 Square Apartment, Sai Chowk, near Khadakpada Circle, Kalyan (W) 421301
- **Phone:** `+91 90822 77978`
- **Hours:** Mon–Sat, 9:00 AM – 1:30 PM & 3:00 PM – 8:00 PM
- **Doctors:** Dr. Rutuja Butala (PT) & Dr. Aaditya Shetye (PT)
- **Services:** Musculoskeletal Physiotherapy, Sports Injury Rehab, Dry Needling, Manual Therapy, Post-Surgical Rehab, Home Visits
- **Instagram:** `https://instagram.com/meridianmotion9`

Plus **`FAQPage` JSON-LD** on `faq.html` so Google can display expandable questions right in search results.

### 4. Add `robots.txt`, `sitemap.xml` & Canonical Links
- `public/robots.txt` — tells Google it's allowed to crawl the entire site and points to the sitemap.
- `public/sitemap.xml` — lists all 8 pages so Google indexes every single one cleanly.
- `<link rel="canonical" href="https://YOUR-DOMAIN/...">` on each page so Google never splits ranking across `www` / non-`www` or `index.html` / `/`.

---

## Part 2 — Google Business Profile (Free — Biggest Impact!)
Have the doctors claim/verify the clinic at **google.com/business** (takes ~15 minutes):

1. **Primary Category:** `Physical therapy clinic` *(or `Physiotherapist`)*
2. **Exact NAP Match (Critical):** Name, Address, and Phone must match the website **character-for-character**:
   - `306, 3rd Floor, 9 Square Apartment, Sai Chowk, near Khadakpada Circle, Kalyan (W) 421301`
   - `+91 90822 77978`
3. **Add Website & Hours:** Exact Mon–Sat split timings (9:00 AM – 1:30 PM & 3:00 PM – 8:00 PM).
4. **Upload Real Clinic Photos:** Reception, treatment cubicles, rehab zone, Dr. Rutuja, Dr. Aaditya (Google loves real photos over stock!).
5. **List Every Service Explicitly:** Back pain physio, neck pain, sciatica, knee pain, frozen shoulder, dry needling, sports injury rehab, kinesio taping, post-surgical rehab, geriatric physio, home visits.
6. **Reviews (The #1 Ranking Superpower):**
   - Share the direct Google Review link on WhatsApp after a happy patient finishes treatment.
   - Ask them casually to mention what they were treated for (e.g., *"knee pain"*, *"back pain"*, *"home visit"*).
   - **Reply to every review** warmly within 2–3 days.
7. **Seed 3–4 Q&As:** Post & answer common questions directly on Google Maps (e.g., *"Do you offer home visits in Khadakpada?"*, *"What are clinic timings?"*, *"Do I need a doctor's referral?"*).

---

## Part 3 — Google Search Console (Free — One-Time Submission)
Once the final domain is live (e.g. `meridianmotion.in`):
1. Open **search.google.com/search-console** → add the clinic domain.
2. Submit `https://YOUR-DOMAIN/sitemap.xml`.
3. Click **Inspect URL → Request Indexing** for the homepage.
4. Check back in 2–4 weeks to see exact keywords people in Kalyan/Khadakpada searched to find the clinic!

---

## Part 4 — Simple Free Ongoing Habits (5 min/week)
- **Cross-link Instagram & Website:** Keep the website link in `@meridianmotion9`'s Instagram bio.
- **Add 1–2 short blog guides per month** answering real patient questions from Kalyan (e.g., *"Lower back pain from Mumbai local train commute"*, *"Frozen shoulder recovery timeline"* — matches their real Instagram reels!).
- **Free Indian health listings:** Claim free profiles on **Justdial**, **Practo**, **Lybrate**, and **Bing Places** with the **exact same Name, Address, and Phone**.

---

## What NOT to Spend Money On
- ❌ Paid "guaranteed #1 on Google in 7 days" SEO agencies.
- ❌ Stuffing `"best physio in Kalyan West Khadakpada"` awkwardly into every paragraph — Google penalizes spammy writing and patients distrust it.
- ❌ Buying fake backlinks or fake reviews (can permanently suspend Google Business Profile).

---

## Before I Implement Part 1, I Just Need One Thing:
- Your **final live domain URL** (e.g., `https://meridianmotion.in` — currently shown on the brochure) so `sitemap.xml`, `canonical`, and Open Graph links point to the exact right address.
