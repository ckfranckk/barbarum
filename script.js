(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- hero entrance ---------- */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => document.body.classList.add("is-ready"));
  });

  /* ---------- nav, progress ---------- */
  const nav = document.getElementById("nav");
  const progressBar = document.querySelector(".progress__bar");
  let ticking = false;

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
    if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 24);
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* ---------- active nav link ---------- */
  const navLinks = Array.from(document.querySelectorAll(".nav__links a"));
  const observedSections = ["problema", "formula", "metodo", "resultados", "colmeia", "projeto", "conclusao"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && navLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.remove("is-active"));
        const link = navLinks.find((a) => a.getAttribute("href") === `#${entry.target.id}`);
        if (link) link.classList.add("is-active");
      });
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });
    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ---------- mobile menu ---------- */
  const menu = document.getElementById("menu");
  const menuToggle = document.querySelector(".nav__toggle");
  const menuClose = document.querySelector(".menu__close");
  let lastFocus = null;

  function openMenu() {
    if (!menu) return;
    lastFocus = document.activeElement;
    menu.hidden = false;
    document.body.classList.add("menu-open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Fechar menu");
    }
    requestAnimationFrame(() => menuClose && menuClose.focus());
  }

  function closeMenu(restoreFocus = true) {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    document.body.classList.remove("menu-open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    }
    if (restoreFocus && lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  if (menuToggle) menuToggle.addEventListener("click", () => (menu.hidden ? openMenu() : closeMenu()));
  if (menuClose) menuClose.addEventListener("click", () => closeMenu());

  if (menu) {
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu(false);
        const target = document.querySelector(link.getAttribute("href"));
        if (!target) return;
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
    });

    menu.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = Array.from(menu.querySelectorAll("a[href], button:not([disabled])"));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------- ingredient tabs ---------- */
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
  let activeTab = Math.max(0, tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true"));

  function selectTab(index, focus = false) {
    if (!tabs.length) return;
    const next = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const selected = i === next;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
      tab.classList.toggle("is-active", selected);
      if (panels[i]) {
        panels[i].hidden = !selected;
        panels[i].classList.toggle("is-active", selected);
      }
    });
    activeTab = next;
    const list = tabs[next].parentElement;
    if (list && list.scrollWidth > list.clientWidth + 1) {
      list.scrollTo({
        left: Math.max(0, tabs[next].offsetLeft - 16),
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
    if (focus) tabs[next].focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(index));
    tab.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        selectTab(activeTab + 1, true);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        selectTab(activeTab - 1, true);
      } else if (event.key === "Home") {
        event.preventDefault();
        selectTab(0, true);
      } else if (event.key === "End") {
        event.preventDefault();
        selectTab(tabs.length - 1, true);
      }
    });
  });

  /* ---------- honeycomb hover link ---------- */
  document.querySelectorAll(".reasons li[data-cell]").forEach((item) => {
    const cell = item.getAttribute("data-cell");
    const group = document.querySelector(`.comb__group[data-cell="${cell}"]`);
    if (!group) return;
    item.addEventListener("mouseenter", () => group.classList.add("is-lit"));
    item.addEventListener("mouseleave", () => group.classList.remove("is-lit"));
  });

  /* ---------- results bars ---------- */
  const results = document.querySelector(".results");
  if (results) {
    const reveal = () => results.classList.add("is-inview");
    if ("IntersectionObserver" in window && !reduceMotion) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal();
            observer.disconnect();
          }
        });
      }, { threshold: 0.25 });
      observer.observe(results);
    } else {
      reveal();
    }
  }

  /* ---------- honeycomb background ---------- */
  const combField = document.querySelector("[data-comb-field]");

  function buildCombField() {
    if (!combField) return;
    const rect = combField.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;

    const r = rect.width < 760 ? 24 : 33;
    const hexWidth = Math.sqrt(3) * r;
    const rowHeight = 1.5 * r;
    const cols = Math.ceil(rect.width / hexWidth) + 2;
    const rows = Math.ceil(rect.height / rowHeight) + 2;
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", `0 0 ${rect.width} ${rect.height}`);
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");

    for (let row = -1; row < rows; row += 1) {
      for (let col = -1; col < cols; col += 1) {
        const cx = col * hexWidth + (Math.abs(row) % 2 ? hexWidth / 2 : 0);
        const cy = row * rowHeight;
        const points = [];
        for (let k = 0; k < 6; k += 1) {
          const angle = (-90 + 60 * k) * Math.PI / 180;
          points.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`);
        }
        const polygon = document.createElementNS(ns, "polygon");
        polygon.setAttribute("points", points.join(" "));
        const filled = (row * 7 + col * 3) % 13 === 0;
        polygon.setAttribute("fill", filled ? "rgba(227,166,60,.045)" : "none");
        polygon.setAttribute("stroke", "rgba(227,166,60,.105)");
        polygon.setAttribute("stroke-width", "1");
        svg.appendChild(polygon);
      }
    }

    combField.replaceChildren(svg);
  }

  if (combField) {
    buildCombField();
    let resizeTimer;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(buildCombField, 180);
    });
    if ("ResizeObserver" in window) {
      let lastWidth = combField.clientWidth;
      let lastHeight = combField.clientHeight;
      const resizeObserver = new ResizeObserver(() => {
        const width = combField.clientWidth;
        const height = combField.clientHeight;
        if (Math.abs(width - lastWidth) > 40 || Math.abs(height - lastHeight) > 40) {
          lastWidth = width;
          lastHeight = height;
          buildCombField();
        }
      });
      resizeObserver.observe(combField);
    }
  }
})();
