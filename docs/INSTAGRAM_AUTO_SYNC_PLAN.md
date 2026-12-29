# Meridian Motion — Free Auto-Sync Instagram Plan (`@meridianmotion9`)

**Status:** Paused until client's GitHub + Instagram Business access are ready.  
**Trigger:** When you say *"attach their Instagram and GitHub together"*, execute Phase 1 and guide Phase 2 step by step.

---

## Goal
Automatically pull **real reels, posts, thumbnails, captions, and links** from `@meridianmotion9` into the homepage **Guides & Instagram** section — **100% free forever**, zero watermarks, zero third-party subscriptions, and **zero manual renewals** for non-technical clinic owners.

---

## How We Eliminate the 60-Day Token Expiry (Two Free Ways)

### Option A — Best / Truly Set-and-Forget: **Meta System User Token (Never Expires)**
- Created inside the clinic's free **Meta Business Manager** (`business.facebook.com`).
- Officially **does not expire based on time** — no 60-day rotation, no cron refresh needed.
- **Requirement:** `@meridianmotion9` must be a **Professional (Business or Creator)** account claimed inside Meta Business Manager and linked to the clinic's Facebook Page.
- **Only edge cases that invalidate it:** Deleting/changing the System User, revoking app access, or uninstalling the app from Business Manager.

### Option B — Backup (No Facebook Page Required): **Auto-Refreshing Long-Lived Token**
- Uses Meta's **Instagram API with Instagram Login** (60-day token).
- Inside the GitHub Action, once every 30 days (safely between the 24-hour and 60-day window), the script calls:
  ```http
  GET https://graph.instagram.com/refresh_access_token
    ?grant_type=ig_refresh_token
    &access_token=<CURRENT_TOKEN>
  ```
- Using a fine-grained GitHub Personal Access Token (`secrets: write` scoped strictly to this repo), the Action **automatically encrypts and saves the refreshed token back into GitHub Secrets** — silently pushing expiry out another 60 days forever.

---

## Architecture (100% Free Tier)

```
@meridianmotion9 (Instagram Professional Account)
        │
        ▼  (Daily GitHub Action — free minutes)
scripts/sync-instagram.mjs
  1. Fetches latest 12 posts/reels from official Meta Graph API
  2. Downloads real cover thumbnails → public/images/insta/
     (prevents Instagram CDN URLs from expiring!)
  3. Writes clean metadata → public/data/instagram.json
     (id, media_type, caption, permalink, local thumbnail, timestamp)
  4. (Option B only) Refreshes token every 30 days & updates secret
  5. Commits changes back to repo only when new posts exist
        │
        ▼
index.html + src/home.js + src/home.css
  • Loads /data/instagram.json (graceful fallback to existing 4 clinic cards)
  • Renders custom 4:5 cards inside a horizontal scroll-snap carousel
```

---

## UX Plan for More Than 4 Reels/Posts
- **Desktop:** Keep **4 crisp `4:5` cards visible** at a time with subtle circular **`←` / `→` arrow buttons** beside `Follow on Instagram ↗` (fetches up to **12** latest items).
- **Mobile / Touch:** Native swipeable carousel with `scroll-snap-type: x mandatory`, peeking ~1.35 cards so visitors immediately see more items exist.
- **Play badges:** Shown automatically only on `VIDEO` / `REEL` items.
- **Zero hover `scale()`:** Subtle `-2px` lift and shadow matching the rest of the site.
- **Captions:** Clamped cleanly to 2 lines over the dark bottom scrim.
- **Exit path:** End with a clean **`View all on Instagram ↗`** card (or rely on the top-right link) — **never** stack 2–3 rows of Instagram cards on the homepage.

---

## Phase 1 — Repo Implementation (To Build When Resumed)
1. **`index.html`:** Convert `.insta-grid` into a horizontal `.insta-carousel` track with `←` / `→` controls and `data-insta-feed` hook (keeps the current 4 clinic/doctor cards as instant fallback).
2. **`src/home.css`:** Style the 4-up desktop / swipeable mobile snap-carousel, nav buttons, disabled states, and clean 2-line caption clamping.
3. **`src/home.js`:** Fetch `/data/instagram.json`, hydrate carousel cards safely (`textContent` / escaped URLs), toggle play badges by `media_type`, and wire `←` / `→` scrolling + disabled states.
4. **`scripts/sync-instagram.mjs`:** Zero-dependency Node script to fetch latest 12 items, cache cover images into `public/images/insta/`, prune old images (>12), and write `public/data/instagram.json`.
5. **`.github/workflows/sync-instagram.yml`:** Daily scheduled run (`cron: "15 4 * * *"`) + manual `workflow_dispatch` trigger; commits only if JSON or thumbnails changed.

---

## Phase 2 — One-Time Client Setup Checklist (~15 min)
1. Confirm `@meridianmotion9` is a **Business or Creator** account.
2. Choose token method:
   - **Option A (Recommended):** Meta Business Manager → link IG + Facebook Page → Create App (`Instagram Graph API`) → add **System User** → generate **non-expiring System User Token** with `instagram_basic` and `pages_show_list` (plus `pages_read_engagement` if required).
   - **Option B (No FB Page):** Meta Developer App (`Instagram API with Instagram Login`) → add `@meridianmotion9` as tester → accept invite in IG app → generate 60-day token + create a repo-scoped fine-grained GitHub PAT (`Actions secrets: Read and write`).
3. Add secrets in the client's GitHub repo (`Settings → Secrets and variables → Actions`):
   - `INSTAGRAM_ACCESS_TOKEN`
   - `IG_USER_ID` *(Option A)* or `GH_SECRETS_TOKEN` *(Option B)*
4. Run the **Sync Instagram** workflow once from the `Actions` tab.
5. Verify real thumbnails + links appear in `public/data/instagram.json` and live site.

---

## Fallback & Safety Guarantees
- If the API is ever temporarily unreachable or a token is revoked, **the live site never breaks** — it continues showing the last cached `public/data/instagram.json` + local `public/images/insta/` images (or the 4 clinic fallback cards).
- Tokens are stored exclusively in encrypted **GitHub Actions Secrets**, never committed to git.
