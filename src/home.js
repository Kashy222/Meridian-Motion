// Meridian Motion — Lightweight Progressive Enhancement (2026)
import { initI18n } from "./i18n.js";

(() => {
  initI18n();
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
      submenu.style.top = `${Math.round(shellRect.bottom + 10)}px`;
      submenu.style.left = `${Math.round(shellRect.left)}px`;
      submenu.style.width = `${Math.round(shellRect.width)}px`;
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
      menu.addEventListener("toggle", (event) => {
        const open = event.newState === "open";
        menuButton.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("has-mobile-menu", open);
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
    whatsappForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(whatsappForm);
      const name = String(data.get("name") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const service = String(data.get("service") || "General consultation").trim();
      const message = String(data.get("message") || "").trim();

      const lines = [
        `Hello Meridian Motion, I would like to book an appointment.`,
        name ? `Name: ${name}` : "",
        phone ? `Phone: ${phone}` : "",
        `Concern / Service: ${service}`,
        message ? `Notes: ${message}` : "",
      ].filter(Boolean);

      const url = `https://wa.me/919082277978?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  // 5. Delayed Scroll Cue on Homepage (shows after 5s idle, hides permanently on scroll)
  const scrollCue = document.querySelector("[data-scroll-cue]");
  if (scrollCue) {
    let dismissed = window.scrollY > 20;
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
        if (!dismissed && window.scrollY <= 20) {
          scrollCue.classList.add("is-visible");
        }
      }, 5000);
    }

    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY > 20) dismissCue();
      },
      { passive: true }
    );

    scrollCue.addEventListener("click", () => dismissCue());
  }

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
