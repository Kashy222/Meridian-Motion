// Meridian Motion — Lightweight Progressive Enhancement (2026)
import { initI18n } from "./i18n.js";
import { initCms } from "./cms.js";
import { CMS_CONFIG } from "./cms-config.js";

(() => {
  initI18n();
  initCms();
  const header = document.querySelector(".site-header");
  const inner = header?.querySelector(".header-inner");
  const menu = header?.querySelector("#site-menu");
  const menuButton = header?.querySelector(".menu-button");
  const dropdownItem = header?.querySelector(".nav-dropdown");
  const trigger = header?.querySelector(".dropdown-trigger");
  const submenu = header?.querySelector("#services-menu");

  // 1. Adaptive Responsive Navigation (clean fixed positioning below floating pill)
  if (header && inner && menu && trigger && submenu) {
    const headerShell = header.querySelector(".header-shell") || header;
    let lastHeaderWidth = 0;
    let isWide = false;
    let hoverPreview = false;
    let closeTimer = null;

    const clearCloseTimer = () => {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
    };

    const positionSubmenu = () => {
      if (!isWide) return;
      const shellRect = headerShell.getBoundingClientRect();
      const targetWidth = Math.round(Math.min(shellRect.width * 0.84, 960));
      const targetLeft = Math.round(shellRect.left + (shellRect.width - targetWidth) / 2);
      submenu.style.top = `${Math.round(shellRect.bottom + 10)}px`;
      submenu.style.left = `${targetLeft}px`;
      submenu.style.width = `${targetWidth}px`;
    };

    const closeSubmenu = () => {
      clearCloseTimer();
      document.body.classList.remove("has-mega-open");
      if (isWide) {
        if (submenu.matches(":popover-open")) {
          submenu.hidePopover?.();
        }
      } else {
        submenu.hidden = true;
      }
      trigger.setAttribute("aria-expanded", "false");
      hoverPreview = false;
    };

    const scheduleClose = () => {
      clearCloseTimer();
      closeTimer = setTimeout(() => {
        if (hoverPreview) closeSubmenu();
      }, 160);
    };

    const syncLayout = (forceMeasure = false) => {
      const currentWidth = header.getBoundingClientRect().width;
      if (!forceMeasure && !isWide && currentWidth <= lastHeaderWidth) {
        return;
      }
      lastHeaderWidth = currentWidth;

      const menuWasOpen = menu.matches(":popover-open");

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");
      submenu.setAttribute("popover", "auto");
      submenu.hidden = false;

      const fits = inner.scrollWidth <= inner.clientWidth + 1;
      isWide = fits;

      if (fits) {
        header.classList.add("is-wide");
        menu.removeAttribute("popover");
        submenu.setAttribute("popover", "auto");
        submenu.hidden = false;
        trigger.setAttribute("aria-expanded", "false");
      } else {
        header.classList.remove("is-wide");
        submenu.removeAttribute("popover");
        submenu.style.top = "";
        submenu.style.left = "";
        submenu.style.width = "";
        submenu.hidden = true;
        document.body.classList.remove("has-mega-open");
        trigger.setAttribute("aria-expanded", "false");
        menu.setAttribute("popover", "auto");
        if (menuWasOpen) {
          menu.showPopover?.();
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    // Narrow disclosure toggle
    trigger.addEventListener("click", (event) => {
      if (isWide) {
        clearCloseTimer();
        if (hoverPreview) {
          event.preventDefault();
          hoverPreview = false;
        }
        return;
      }
      event.preventDefault();
      const willOpen = submenu.hidden;
      submenu.hidden = !willOpen;
      trigger.setAttribute("aria-expanded", String(willOpen));
    });

    // Keep aria-expanded synchronized with wide popover state & always position cleanly below navbar pill
    submenu.addEventListener("toggle", (event) => {
      if (!isWide) return;
      const open = event.newState === "open";
      trigger.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("has-mega-open", open);
      if (open) {
        positionSubmenu();
      } else {
        hoverPreview = false;
      }
    });

    // Reposition cleanly if viewport scrolls/resizes while open
    window.addEventListener("scroll", () => {
      if (isWide && submenu.matches(":popover-open")) positionSubmenu();
    }, { passive: true });
    window.addEventListener("resize", () => {
      if (isWide && submenu.matches(":popover-open")) positionSubmenu();
    }, { passive: true });

    // Smooth desktop hover preview with hover bridge delay between trigger & top-layer popover
    if (dropdownItem) {
      const openOnHover = (event) => {
        if (
          !isWide ||
          event.pointerType === "touch" ||
          !matchMedia("(hover: hover)").matches
        ) {
          return;
        }
        clearCloseTimer();
        if (!submenu.matches(":popover-open")) {
          hoverPreview = true;
          positionSubmenu();
          submenu.showPopover?.();
        }
      };

      dropdownItem.addEventListener("pointerenter", openOnHover);
      submenu.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "touch") clearCloseTimer();
      });

      dropdownItem.addEventListener("pointerleave", (event) => {
        if (isWide && hoverPreview && event.pointerType !== "touch") {
          scheduleClose();
        }
      });
      submenu.addEventListener("pointerleave", (event) => {
        if (isWide && hoverPreview && event.pointerType !== "touch") {
          scheduleClose();
        }
      });

      dropdownItem.addEventListener("focusout", (event) => {
        if (
          isWide &&
          event.relatedTarget &&
          !dropdownItem.contains(event.relatedTarget) &&
          !submenu.contains(event.relatedTarget)
        ) {
          closeSubmenu();
        }
      });
    }

    // Close mobile popover when clicking an in-page link
    menu.addEventListener("click", (event) => {
      if (!isWide && event.target.closest("a") && menu.matches(":popover-open")) {
        menu.hidePopover?.();
      }
    });

    // Measure on resize and font load
    const ro = new ResizeObserver(() => syncLayout(isWide));
    ro.observe(header);
    ro.observe(menu);
    document.fonts?.ready?.then(() => syncLayout(true));
    syncLayout(true);

    // Keep mobile menu button accessible state fresh & toggle blur scrim below navbar
    if (menuButton) {
      const iconSvg = menuButton.querySelector("svg");
      const openIconMarkup =
        '<line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" />';
      const closedIconMarkup = iconSvg ? iconSvg.innerHTML : "";

      menu.addEventListener("toggle", (event) => {
        const open = event.newState === "open";
        menuButton.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("has-mobile-menu", open);
        if (iconSvg) {
          iconSvg.innerHTML = open ? openIconMarkup : closedIconMarkup;
        }
      });
    }
  }

  // 2. Scrolled Header State (clean subtle elevation on scroll)
  if (header) {
    const updateScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
  }

  // 3. Subtle Scroll Reveal Fallback (only if CSS view() timeline is unsupported)
  const supportsViewTimeline = CSS.supports(
    "(animation-timeline: view()) and (animation-range: entry)"
  );
  const prefersMotion = matchMedia("(prefers-reduced-motion: no-preference)").matches;

  if (!supportsViewTimeline && prefersMotion && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-pending");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add("is-pending");
        observer.observe(el);
      }
    });
  }

  // 4. WhatsApp Appointment Request Helper (Contact Page — zero fake backend)
  const whatsappForm = document.querySelector("[data-whatsapp-form]");
  if (whatsappForm) {
    let statusEl = whatsappForm.parentElement?.querySelector(".form-wa-status");
    if (!statusEl) {
      statusEl = document.createElement("p");
      statusEl.className = "form-note form-wa-status";
      statusEl.setAttribute("role", "status");
      statusEl.setAttribute("aria-live", "polite");
      statusEl.hidden = true;
      whatsappForm.insertAdjacentElement("afterend", statusEl);
    }

    whatsappForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!whatsappForm.checkValidity()) {
        whatsappForm.reportValidity();
        return;
      }

      const data = new FormData(whatsappForm);
      const name = String(data.get("name") || "").trim();
      const service = String(data.get("service") || "General consultation").trim();
      const message = String(data.get("message") || "").trim();

      const lines = [
        `Hello Meridian Motion, I would like to book an appointment.`,
        name ? `Name: ${name}` : "",
        `Concern / Service: ${service}`,
        message ? `Notes: ${message}` : "",
      ].filter(Boolean);

      const url = `https://wa.me/919082277978?text=${encodeURIComponent(lines.join("\n"))}`;

      // Optional non-blocking lead logging to the "Leads" tab in the same Google Sheet
      if (CMS_CONFIG.leadWebhookUrl && CMS_CONFIG.leadWebhookUrl.startsWith("http")) {
        const payload = JSON.stringify({
          timestamp: new Date().toISOString(),
          name,
          service,
          notes: message,
          language: document.documentElement.getAttribute("data-lang") || "en",
          page: window.location.pathname,
        });
        try {
          if (navigator.sendBeacon) {
            navigator.sendBeacon(
              CMS_CONFIG.leadWebhookUrl,
              new Blob([payload], { type: "text/plain;charset=utf-8" })
            );
          } else {
            fetch(CMS_CONFIG.leadWebhookUrl, {
              method: "POST",
              mode: "no-cors",
              keepalive: true,
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: payload,
            }).catch(() => {});
          }
        } catch {
          // Never block the user's WhatsApp chat from opening
        }
      }

      // Render direct fallback link first (handles popup blockers & Instagram in-app browser)
      statusEl.replaceChildren();
      statusEl.append("Opening WhatsApp chat with ");
      const strongNum = document.createElement("strong");
      strongNum.className = "no-break";
      strongNum.textContent = "+91 90822 77978";
      statusEl.append(strongNum, ". If it didn't open, ");
      const directLink = document.createElement("a");
      directLink.href = url;
      directLink.target = "_blank";
      directLink.rel = "noopener noreferrer";
      directLink.style.color = "var(--mm-olive-deep)";
      directLink.style.fontWeight = "600";
      directLink.style.textDecoration = "underline";
      directLink.textContent = "tap here to open WhatsApp";
      statusEl.append(directLink, ".");
      statusEl.hidden = false;

      const win = window.open(url, "_blank", "noopener,noreferrer");
      if (!win) {
        // Fallback for strict mobile/in-app browsers that block window.open
        window.location.href = url;
      }
    });
  }

  // 4b. Blog Topic Filter Chips (actual filtering + active state)
  const journalNav = document.querySelector(".journal-nav");
  if (journalNav) {
    const chips = Array.from(journalNav.querySelectorAll(".journal-chip"));
    const guides = Array.from(document.querySelectorAll("#back-pain-signs, #sports-recovery, #daily-exercises"));

    chips.forEach((chip) => {
      chip.addEventListener("click", (event) => {
        const targetHash = chip.getAttribute("href") || "";
        const isAll = chip === chips[0];
        if (!guides.length) return;

        event.preventDefault();
        chips.forEach((c) => c.classList.toggle("is-active", c === chip));

        if (isAll) {
          guides.forEach((el) => { el.hidden = false; });
        } else {
          const targetId = targetHash.replace(/^#/, "");
          guides.forEach((el) => {
            el.hidden = el.id !== targetId;
          });
        }
      });
    });
  }

  // 5. Delayed Scroll Cue on Homepage (shows after 5s idle, hides permanently on scroll)
  const scrollCue = document.querySelector("[data-scroll-cue]");
  if (scrollCue) {
    let dismissed = window.scrollY > 4;
    let cueTimer = null;

    const dismissCue = () => {
      if (dismissed) return;
      dismissed = true;
      if (cueTimer) {
        clearTimeout(cueTimer);
        cueTimer = null;
      }
      scrollCue.classList.remove("is-visible");
    };

    if (!dismissed) {
      cueTimer = setTimeout(() => {
        if (!dismissed && window.scrollY <= 4) {
          scrollCue.classList.add("is-visible");
        }
      }, 5000);
    }

    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY > 4) dismissCue();
      },
      { passive: true }
    );

    scrollCue.addEventListener("click", () => dismissCue());
  }

  const menuIcons = {
    "index.html":
      '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/>',
    "about.html":
      '<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c0-3 2.7-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.5c2.6.2 5 2 5 4.8"/>',
    services:
      '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    "testimonials.html":
      '<polygon points="12 3 14.8 8.7 21 9.6 16.5 14 17.6 20.2 12 17.2 6.4 20.2 7.5 14 3 9.6 9.2 8.7 12 3"/>',
    "blog.html":
      '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16.5H6.5A2.5 2.5 0 0 0 4 22V5.5Z"/><path d="M8 7.5h8"/><path d="M8 11.5h6"/>',
    "faq.html":
      '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.3a2.6 2.6 0 0 1 5.1.8c0 1.8-2.5 2.2-2.5 4"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor" stroke="none"/>',
  };

  const attachMenuIcons = () => {
    const menuEl = document.getElementById("site-menu");
    if (!menuEl) return;

    const existingHead = menuEl.querySelector(".sheet-head");
    if (existingHead) existingHead.remove();

    const items = menuEl.querySelectorAll(":scope > li");
    items.forEach((li) => {
      if (li.classList.contains("sheet-head") || li.classList.contains("lang-mobile-row")) return;
      const target = li.querySelector(":scope > a, :scope > .dropdown-trigger");
      if (!target || target.querySelector(".menu-link-icon")) return;
      if (target.classList.contains("header-cta")) return;

      let key = null;
      if (target.classList.contains("dropdown-trigger")) {
        key = "services";
      } else {
        const href = (target.getAttribute("href") || "").split("#")[0].split("/").pop();
        key = menuIcons[href] ? href : null;
      }
      if (!key) return;

      const iconWrap = document.createElement("span");
      iconWrap.className = "menu-link-icon";
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' +
        menuIcons[key] +
        "</svg>";

      const chevron = target.querySelector("svg");
      const labelNodes = [];
      Array.from(target.childNodes).forEach((node) => {
        if (node !== chevron) labelNodes.push(node);
      });
      const labelSpan = document.createElement("span");
      labelSpan.className = "menu-link-label";
      labelNodes.forEach((n) => labelSpan.appendChild(n));

      target.prepend(labelSpan);
      target.prepend(iconWrap);
    });
  };
  attachMenuIcons();

  // 6. Calm Logo-Inspired Navigation Loader (shows only when navigation takes >160ms)
  const loaderEl = document.createElement("div");
  loaderEl.className = "mm-loader";
  loaderEl.setAttribute("aria-hidden", "true");
  loaderEl.innerHTML =
    '<div class="mm-loader-bar"></div>' +
    '<div class="mm-loader-stack">' +
    '<div class="mm-loader-emblem">' +
    '<span class="mm-loader-halo"></span>' +
    '<svg class="mm-loader-orbit" viewBox="0 0 100 100" fill="none" aria-hidden="true">' +
    '<circle cx="50" cy="50" r="46" stroke="rgba(91, 130, 45, 0.14)" stroke-width="2" />' +
    '<path d="M50 4a46 46 0 0 1 42.3 27.8" stroke="#5b822d" stroke-width="2.6" stroke-linecap="round" />' +
    '<path d="M50 96a46 46 0 0 1-28.9-10.2" stroke="#cbe669" stroke-width="2.4" stroke-linecap="round" />' +
    "</svg>" +
    '<img src="images/favicon.png" alt="" width="56" height="56" />' +
    "</div>" +
    '<div class="mm-loader-copy">' +
    '<span class="mm-loader-brand">Meridian Motion</span>' +
    '<span class="mm-loader-status">Opening page…</span>' +
    "</div>" +
    "</div>";
  document.body.appendChild(loaderEl);

  let loaderTimer = null;
  const hideLoader = () => {
    if (loaderTimer) {
      clearTimeout(loaderTimer);
      loaderTimer = null;
    }
    loaderEl.classList.remove("is-active");
    loaderEl.setAttribute("aria-hidden", "true");
  };

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest("a[href]");
    if (!link) return;
    if (link.target && link.target !== "_self") return;
    if (link.hasAttribute("download")) return;

    const rawHref = link.getAttribute("href");
    if (!rawHref || rawHref.startsWith("#") || /^(tel:|mailto:|javascript:)/i.test(rawHref)) return;

    let nextUrl;
    try {
      nextUrl = new URL(link.href, window.location.href);
    } catch {
      return;
    }

    if (nextUrl.origin !== window.location.origin) return;
    if (
      nextUrl.pathname === window.location.pathname &&
      nextUrl.search === window.location.search &&
      nextUrl.hash
    ) {
      return;
    }

    if (loaderTimer) clearTimeout(loaderTimer);
    loaderTimer = setTimeout(() => {
      loaderEl.classList.add("is-active");
      loaderEl.setAttribute("aria-hidden", "false");
    }, 160);
  });

  window.addEventListener("pageshow", hideLoader);
  window.addEventListener("pagehide", () => {
    if (loaderTimer) {
      clearTimeout(loaderTimer);
      loaderTimer = null;
    }
  });
})();

// Vercel Web Analytics (zero-dependency, privacy-friendly)
const va = document.createElement("script");
va.defer = true;
va.src = "/_vercel/insights/script.js";
document.head.appendChild(va);
