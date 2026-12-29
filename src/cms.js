// Meridian Motion — Zero-Dependency Google Sheets CMS Loader
// Gracefully hydrates Reviews, Instagram Reels, and Blog Guides when CSV URLs
// are configured in src/cms-config.js. If unconfigured or offline, the built-in
// HTML fallback cards remain untouched.

import { CMS_CONFIG } from "./cms-config.js";

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field.trim());
      field = "";
    } else if (ch === "\n" || (ch === "\r" && next === "\n")) {
      row.push(field.trim());
      if (row.some((cell) => cell !== "")) rows.push(row);
      row = [];
      field = "";
      if (ch === "\r") i += 1;
    } else {
      field += ch;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell !== "")) rows.push(row);
  }

  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim().toLowerCase());
  return rows.slice(1).map((cells) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = (cells[idx] ?? "").trim();
    });
    return obj;
  });
}

function isShown(row) {
  const val = (row.show || "").toLowerCase();
  return val === "yes" || val === "true" || val === "1" || val === "y";
}

function safeUrl(raw) {
  const url = (raw || "").trim();
  if (!url) return "";
  if (url.startsWith("/") || url.startsWith("images/") || url.startsWith("./")) return url;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "";
  } catch {
    return "";
  }
}

function toImageUrl(raw) {
  const url = safeUrl(raw);
  if (!url) return "";
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i)
    || url.match(/drive\.google\.com\/open\?id=([^&]+)/i);
  if (driveMatch) {
    return `https://drive.google.com/thumbnail?id=${driveMatch[1]}&sz=w1000`;
  }
  return url;
}

function getInitials(name) {
  const parts = (name || "")
    .replace(/\./g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "MM";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function slugify(str) {
  return (str || "guide")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "guide";
}

async function fetchSheetRows(url) {
  if (!url || !url.startsWith("http")) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(url, { signal: controller.signal, cache: "no-store" });
    if (!res.ok) return null;
    const text = await res.text();
    const rows = parseCsv(text).filter(isShown);
    return rows.length > 0 ? rows : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function buildReviewCard(item) {
  const figure = document.createElement("figure");
  figure.className = "quote-card is-visible";

  const quote = document.createElement("blockquote");
  quote.textContent = item.review || "";
  figure.appendChild(quote);

  const caption = document.createElement("figcaption");
  caption.className = "quote-author";

  const avatar = document.createElement("span");
  avatar.className = "quote-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = getInitials(item.name);
  caption.appendChild(avatar);

  const textWrap = document.createElement("div");
  const nameP = document.createElement("p");
  nameP.className = "quote-name";
  nameP.textContent = item.name || "Patient";

  if (item.location) {
    const sep = document.createElement("span");
    sep.className = "quote-sep";
    sep.textContent = ", ";
    const loc = document.createElement("span");
    loc.className = "quote-loc";
    loc.textContent = item.location;
    nameP.appendChild(sep);
    nameP.appendChild(loc);
  }

  textWrap.appendChild(nameP);
  caption.appendChild(textWrap);
  figure.appendChild(caption);
  return figure;
}

function buildReelCard(item) {
  const link = document.createElement("a");
  link.className = "insta-card";
  link.href = safeUrl(item.instagramurl) || "https://instagram.com/meridianmotion9";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", item.title ? `View ${item.title} on Instagram` : "View on Instagram");

  const imgSrc = toImageUrl(item.thumbnailurl);
  if (imgSrc) {
    const img = document.createElement("img");
    img.src = imgSrc;
    img.alt = item.title || "Meridian Motion Instagram reel";
    img.width = 282;
    img.height = 376;
    img.loading = "lazy";
    link.appendChild(img);
  }
  return link;
}

function buildHomeBlogCard(item) {
  const slug = slugify(item.title);
  const link = document.createElement("a");
  link.className = "blog-card is-visible";
  link.href = `blog.html#guide-${slug}`;

  const media = document.createElement("div");
  media.className = "blog-media";
  const imgSrc = toImageUrl(item.coverimageurl);
  if (imgSrc) {
    const img = document.createElement("img");
    img.src = imgSrc;
    img.alt = item.title || "Physiotherapy recovery guide";
    img.width = 1024;
    img.height = 683;
    img.loading = "lazy";
    media.appendChild(img);
  }
  link.appendChild(media);

  const body = document.createElement("div");
  body.className = "blog-body";

  const meta = document.createElement("div");
  meta.className = "blog-meta";
  const cat = document.createElement("span");
  cat.textContent = item.category || "Recovery";
  const read = document.createElement("span");
  read.textContent = item.readtime || "3 min read";
  meta.appendChild(cat);
  meta.appendChild(read);
  body.appendChild(meta);

  const h3 = document.createElement("h3");
  h3.textContent = item.title || "";
  body.appendChild(h3);

  const p = document.createElement("p");
  p.textContent = item.summary || "";
  body.appendChild(p);

  link.appendChild(body);
  return link;
}

function buildFullBlogCard(item) {
  const slug = slugify(item.title);
  const article = document.createElement("article");
  article.className = "journal-card is-visible";
  article.id = `guide-${slug}`;

  const imgSrc = toImageUrl(item.coverimageurl);
  if (imgSrc) {
    const media = document.createElement("div");
    media.className = "journal-card-media";
    const img = document.createElement("img");
    img.src = imgSrc;
    img.alt = item.title || "Physiotherapy recovery guide";
    img.width = 1024;
    img.height = 683;
    img.loading = "lazy";
    media.appendChild(img);
    article.appendChild(media);
  }

  const body = document.createElement("div");
  body.className = "journal-card-body";

  const meta = document.createElement("div");
  meta.className = "article-meta";
  const cat = document.createElement("strong");
  cat.textContent = item.category || "Recovery";
  const dot = document.createElement("span");
  dot.setAttribute("aria-hidden", "true");
  dot.textContent = "·";
  const read = document.createElement("span");
  read.textContent = item.readtime || item.date || "3 min read";
  meta.appendChild(cat);
  meta.appendChild(dot);
  meta.appendChild(read);
  body.appendChild(meta);

  const h2 = document.createElement("h2");
  h2.textContent = item.title || "";
  body.appendChild(h2);

  if (item.summary) {
    const sum = document.createElement("p");
    sum.textContent = item.summary;
    body.appendChild(sum);
  }

  const fullText = (item.articlebody || "").trim();
  if (fullText) {
    const paragraphs = fullText.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean);
    paragraphs.forEach((para) => {
      const p = document.createElement("p");
      p.textContent = para;
      body.appendChild(p);
    });
  }

  article.appendChild(body);
  return article;
}

export async function initCms() {
  const quotesGrid = document.querySelector(".quotes-grid");
  const isHomeReviews = Boolean(quotesGrid?.closest("#reviews"));
  const instaGrid = document.querySelector(".insta-grid");
  const homeBlogGrid = document.querySelector("#blog .blog-grid");
  const fullBlogGrid = document.querySelector(".journal-grid");

  const tasks = [];

  if (quotesGrid && CMS_CONFIG.reviewsCsvUrl) {
    tasks.push(
      fetchSheetRows(CMS_CONFIG.reviewsCsvUrl).then((rows) => {
        if (!rows) return;
        const ordered = rows.filter((r) => r.review).reverse();
        if (!ordered.length) return;
        const list = isHomeReviews
          ? (ordered.filter((r) => (r.featured || "").toLowerCase() === "yes").length
              ? ordered.filter((r) => (r.featured || "").toLowerCase() === "yes").slice(0, 4)
              : ordered.slice(0, 4))
          : ordered;
        quotesGrid.replaceChildren(...list.map(buildReviewCard));
      })
    );
  }

  if (instaGrid && CMS_CONFIG.reelsCsvUrl) {
    tasks.push(
      fetchSheetRows(CMS_CONFIG.reelsCsvUrl).then((rows) => {
        if (!rows) return;
        const list = rows.filter((r) => r.thumbnailurl || r.instagramurl).reverse().slice(0, 4);
        if (!list.length) return;
        instaGrid.replaceChildren(...list.map(buildReelCard));
      })
    );
  }

  if ((homeBlogGrid || fullBlogGrid) && CMS_CONFIG.blogCsvUrl) {
    tasks.push(
      fetchSheetRows(CMS_CONFIG.blogCsvUrl).then((rows) => {
        if (!rows) return;
        const ordered = rows.filter((r) => r.title).reverse();
        if (!ordered.length) return;
        if (homeBlogGrid) {
          homeBlogGrid.replaceChildren(...ordered.slice(0, 3).map(buildHomeBlogCard));
        }
        if (fullBlogGrid) {
          fullBlogGrid.replaceChildren(...ordered.map(buildFullBlogCard));
        }
      })
    );
  }

  await Promise.allSettled(tasks);
}
