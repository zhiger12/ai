// =======================================
// HERO + CATALOG ENTRYPOINT
// =======================================

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  // ---------- HERO: TYPING TEXT ----------
  const titleEl = document.getElementById("typed-title");
  const subtitleEl = document.getElementById("typed-subtitle");

  if (titleEl && subtitleEl) {
    const titleText = "Discover the smartest AI tools.";
    const subtitleText =
      "A full-black, ultra-smooth catalog for chat, image, video, code, voice, music, business and learning AI.";

    typeText(titleEl, titleText, 90, () => {
      setTimeout(() => {
        typeText(subtitleEl, subtitleText, 50);
      }, 400);
    });
  }

  // ---------- HERO PAGE (index.html) ----------
  const startBtn = document.getElementById("start-btn");
  const typeCards = document.querySelectorAll(".type-card");

  if (body.classList.contains("hero-body")) {
    // Клик по START → переход в каталог
    if (startBtn) {
      startBtn.addEventListener("click", () => {
        if (startBtn.classList.contains("starting")) return;

        startBtn.classList.add("starting");
        body.classList.add("leave-hero");

        setTimeout(() => {
          window.location.href = "catalog.html";
        }, 900);
      });
    }

    // Клик по карточкам типов → скролл к START
    if (startBtn && typeCards.length > 0) {
      typeCards.forEach((card) => {
        card.addEventListener("click", () => {
          startBtn.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        });
      });
    }
  }

  // ---------- CATALOG PAGE (catalog.html) ----------
  if (body.classList.contains("catalog-body")) {
    initCatalog();
  }
});

// =======================================
// TYPEWRITER EFFECT
// =======================================
function typeText(element, text, speed, done) {
  element.textContent = "";
  let i = 0;

  function step() {
    if (i <= text.length) {
      element.textContent = text.slice(0, i);
      i++;
      setTimeout(step, speed);
    } else if (typeof done === "function") {
      done();
    }
  }

  step();
}

// =======================================
// CATALOG INITIALIZATION
// =======================================
function initCatalog() {
  const body = document.body;

  const gridEl = document.querySelector(".ai-grid");
  const searchInput = document.querySelector(".search-input");
  const chips = document.querySelectorAll(".chip");
  const filtersToggleBtn = document.querySelector(".filters-toggle-btn");
  const sidebarBackdrop = document.querySelector(".sidebar-backdrop");
  const toolCountEl = document.getElementById("tool-count");

  if (!gridEl) return;

  const tools = Array.isArray(window.AI_TOOLS) ? window.AI_TOOLS : [];

  let state = {
    search: "",
    category: null,
    pricing: null,
  };

  renderTools(gridEl, tools, state, toolCountEl);

  // ---------- SEARCH ----------
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.search = searchInput.value.toLowerCase().trim();
      renderTools(gridEl, tools, state, toolCountEl);
    });
  }

  // ---------- FILTER CHIPS ----------
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const type = chip.dataset.filterType;
      const value = chip.dataset.value;

      if (!type || !value) return;

      // снимаем active с других чипов того же типа
      chips.forEach((ch) => {
        if (ch.dataset.filterType === type && ch !== chip) {
          ch.classList.remove("active");
        }
      });

      // переключаем текущий
      if (chip.classList.contains("active")) {
        chip.classList.remove("active");
        if (type === "category") state.category = null;
        if (type === "pricing") state.pricing = null;
      } else {
        chip.classList.add("active");
        if (type === "category") state.category = value;
        if (type === "pricing") state.pricing = value;
      }

      renderTools(gridEl, tools, state, toolCountEl);
    });
  });

  // ---------- SIDEBAR TOGGLE (mobile) ----------
  if (filtersToggleBtn) {
    filtersToggleBtn.addEventListener("click", () => {
      body.classList.toggle("sidebar-open");
    });
  }

  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", () => {
      body.classList.remove("sidebar-open");
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      body.classList.remove("sidebar-open");
    }
  });
}

// =======================================
// RENDER TOOLS CARDS (с кнопкой Details + Open website)
// =======================================
function renderTools(container, tools, state, toolCountEl) {
  container.innerHTML = "";

  const filtered = tools.filter((tool) => {
    // search
    if (state.search) {
      const haystack = (
        tool.name +
        " " +
        (tool.category || "") +
        " " +
        (tool.description || "") +
        " " +
        (tool.tags || []).join(" ")
      )
        .toLowerCase()
        .trim();

      if (!haystack.includes(state.search)) return false;
    }

    // category
    if (state.category && tool.category !== state.category) return false;

    // pricing
    if (state.pricing && tool.pricing !== state.pricing) return false;

    return true;
  });

  if (toolCountEl) {
    toolCountEl.textContent = filtered.length.toString().padStart(2, "0");
  }

  filtered.forEach((tool) => {
    const card = document.createElement("div");
    card.className = "ai-card";
    if (tool.url) card.dataset.url = tool.url;

    // ===== HEADER =====
    const logo = document.createElement("div");
    logo.className = "ai-card-logo";
    logo.textContent = getLogoLetter(tool.name);

    const pill = document.createElement("div");
    pill.className = "ai-card-pill";
    pill.textContent = tool.pricing ? tool.pricing.toUpperCase() : "AI";

    const nameEl = document.createElement("h3");
    nameEl.className = "ai-card-name";
    nameEl.textContent = tool.name;

    // ===== BUTTON: DETAILS =====
    const detailsBtn = document.createElement("button");
    detailsBtn.className = "ai-card-details-btn";
    detailsBtn.type = "button";
    detailsBtn.textContent = "Details";

    // ===== DETAILS PANEL (hidden by default) =====
    const detailsPanel = document.createElement("div");
    detailsPanel.className = "ai-card-details";

    const bigDesc = document.createElement("p");
    bigDesc.className = "ai-card-desc-full";
    bigDesc.textContent =
      tool.description ||
      "AI assistant that helps you work, create or explore faster.";

    const metaFull = document.createElement("div");
    metaFull.className = "ai-card-meta-full";

    if (tool.category) {
      const catTag = document.createElement("div");
      catTag.className = "ai-card-tag";
      catTag.textContent = "Category: " + tool.category;
      metaFull.appendChild(catTag);
    }

    if (tool.pricing) {
      const pricingTag = document.createElement("div");
      pricingTag.className = "ai-card-tag";
      pricingTag.textContent = "Pricing: " + tool.pricing;
      metaFull.appendChild(pricingTag);
    }

    if (Array.isArray(tool.tags)) {
      tool.tags.forEach((t) => {
        const tg = document.createElement("div");
        tg.className = "ai-card-tag";
        tg.textContent = t;
        metaFull.appendChild(tg);
      });
    }

    const openBtn = document.createElement("button");
    openBtn.className = "ai-card-open-full";
    openBtn.type = "button";
    openBtn.textContent = "Open website ↗";
    openBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (tool.url) {
        window.open(tool.url, "_blank");
      }
    });

    detailsPanel.appendChild(bigDesc);
    detailsPanel.appendChild(metaFull);
    detailsPanel.appendChild(openBtn);

    // ===== APPEND ALL =====
    card.appendChild(logo);
    card.appendChild(pill);
    card.appendChild(nameEl);
    card.appendChild(detailsBtn);
    card.appendChild(detailsPanel);

    // ===== LOGIC: TOGGLE DETAILS =====
    detailsBtn.addEventListener("click", (e) => {
      e.stopPropagation();

      const isOpen = card.classList.contains("expanded");

      // закрыть все другие карточки
      document
        .querySelectorAll(".ai-card.expanded")
        .forEach((c) => c.classList.remove("expanded"));

      if (!isOpen) {
        card.classList.add("expanded");
      }
    });

    container.appendChild(card);
  });

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.style.padding = "20px";
    empty.style.fontSize = "13px";
    empty.style.color = "#6b7280";
    empty.textContent = "No AI tools match your filters yet.";
    container.appendChild(empty);
  }
}

// =======================================
// Helper: первая буква логотипа
// =======================================
function getLogoLetter(name) {
  if (!name) return "A";
  const clean = name.replace(/[^\p{L}\p{N}]/gu, "").trim();
  if (!clean) return name[0].toUpperCase();
  return clean[0].toUpperCase();
}
