/* ==========================================================================
   WinSeqX — Vanilla JS State Engine & Unique SVG Diagram Generator
   Author: Kapten Nemo (8XPLOIT)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "winseqx_8xploit_session_v2";

  let state = {
    isSessionActive: false,
    customerName: "",
    laptopModel: "",
    targetOS: "Windows 10 Pro (64-Bit)",
    partitionScheme: "GPT + UEFI (Windows 8.1 / 10 / 11 64-Bit)",
    technicianName: "Kapten Nemo",
    checkedTasks: {},
    customApps: [],
    filter: "all"
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = {
          ...state,
          ...parsed,
          checkedTasks: parsed.checkedTasks || {},
          customApps: Array.isArray(parsed.customApps) ? parsed.customApps : []
        };
      }
    } catch (e) {
      console.warn("LocalStorage read fallback:", e);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("LocalStorage write fallback:", e);
    }
  }

  // ========================================================================
  // Unique SVG Percentage Diagram Factory (Clean — No Text Labels Inside)
  // ========================================================================
  function renderUniqueDiagram(type, percent) {
    const p = Math.max(0, Math.min(100, Math.round(percent)));
    const isDone = p === 100;
    const strokeColor = isDone ? "#10b981" : p > 0 ? "#ef4444" : "#52525b";
    const glowFilter = isDone
      ? "drop-shadow(0 0 5px rgba(16,185,129,0.65))"
      : p > 0
      ? "drop-shadow(0 0 5px rgba(239,68,68,0.6))"
      : "none";

    const centerText = `
      <text x="34" y="38" text-anchor="middle" fill="${isDone ? "#6ee7b7" : "#fafafa"}"
            font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="800">
        ${p}%
      </text>
    `;

    switch (type) {
      case "radial-ring": {
        const r = 26;
        const c = 2 * Math.PI * r;
        const offset = c - (p / 100) * c;
        return `
          <svg viewBox="0 0 68 68" style="filter:${glowFilter}">
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="5" />
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="5"
                    stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"
                    transform="rotate(-90 34 34)" />
            ${centerText}
          </svg>`;
      }

      case "segmented-arc": {
        const segments = 8;
        const activeCount = Math.round((p / 100) * segments);
        let paths = "";
        for (let i = 0; i < segments; i++) {
          const a1 = (i * 360) / segments - 90 + 6;
          const a2 = ((i + 1) * 360) / segments - 90 - 6;
          const rad1 = (a1 * Math.PI) / 180;
          const rad2 = (a2 * Math.PI) / 180;
          const r = 26;
          const x1 = 34 + r * Math.cos(rad1);
          const y1 = 34 + r * Math.sin(rad1);
          const x2 = 34 + r * Math.cos(rad2);
          const y2 = 34 + r * Math.sin(rad2);
          const col = i < activeCount ? strokeColor : "rgba(255,255,255,0.1)";
          paths += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}"
                          fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" />`;
        }
        return `<svg viewBox="0 0 68 68" style="filter:${glowFilter}">${paths}${centerText}</svg>`;
      }

      case "hex-gauge": {
        const perimeter = 168;
        const offset = perimeter - (p / 100) * perimeter;
        return `
          <svg viewBox="0 0 68 68" style="filter:${glowFilter}">
            <polygon points="34,6 58,20 58,48 34,62 10,48 10,20" fill="none"
                     stroke="rgba(255,255,255,0.09)" stroke-width="4.5" stroke-linejoin="round" />
            <polygon points="34,6 58,20 58,48 34,62 10,48 10,20" fill="none"
                     stroke="${strokeColor}" stroke-width="4.5" stroke-linejoin="round"
                     stroke-dasharray="${perimeter}" stroke-dashoffset="${offset.toFixed(1)}" />
            ${centerText}
          </svg>`;
      }

      case "dual-orbit": {
        const r1 = 27;
        const r2 = 20;
        const c1 = 2 * Math.PI * r1;
        const c2 = 2 * Math.PI * r2;
        const off1 = c1 - (p / 100) * c1;
        const off2 = c2 - (p / 100) * c2;
        return `
          <svg viewBox="0 0 68 68" style="filter:${glowFilter}">
            <circle cx="34" cy="34" r="${r1}" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="3.5" />
            <circle cx="34" cy="34" r="${r1}" fill="none" stroke="${strokeColor}" stroke-width="3.5"
                    stroke-dasharray="${c1.toFixed(1)}" stroke-dashoffset="${off1.toFixed(1)}"
                    transform="rotate(-90 34 34)" />
            <circle cx="34" cy="34" r="${r2}" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="2.5" />
            <circle cx="34" cy="34" r="${r2}" fill="none" stroke="${isDone ? "#34d399" : "#fca5a5"}" stroke-width="2.5"
                    stroke-dasharray="${c2.toFixed(1)}" stroke-dashoffset="${off2.toFixed(1)}"
                    transform="rotate(90 34 34)" />
            ${centerText}
          </svg>`;
      }

      case "diamond-gauge": {
        const perim = 158;
        const offset = perim - (p / 100) * perim;
        return `
          <svg viewBox="0 0 68 68" style="filter:${glowFilter}">
            <polygon points="34,6 62,34 34,62 6,34" fill="none"
                     stroke="rgba(255,255,255,0.09)" stroke-width="4.5" stroke-linejoin="round" />
            <polygon points="34,6 62,34 34,62 6,34" fill="none"
                     stroke="${strokeColor}" stroke-width="4.5" stroke-linejoin="round"
                     stroke-dasharray="${perim}" stroke-dashoffset="${offset.toFixed(1)}" />
            ${centerText}
          </svg>`;
      }

      case "cyber-meter": {
        const r = 26;
        const arcLen = Math.PI * r * 1.5;
        const fullCircle = 2 * Math.PI * r;
        const filled = (p / 100) * arcLen;
        return `
          <svg viewBox="0 0 68 68" style="filter:${glowFilter}">
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="5.5"
                    stroke-dasharray="${arcLen.toFixed(1)} ${fullCircle.toFixed(1)}"
                    stroke-linecap="round" transform="rotate(135 34 34)" />
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="5.5"
                    stroke-dasharray="${filled.toFixed(1)} ${fullCircle.toFixed(1)}"
                    stroke-linecap="round" transform="rotate(135 34 34)" />
            ${centerText}
          </svg>`;
      }

      case "radar-sweep": {
        const r = 25;
        const c = 2 * Math.PI * r;
        const off = c - (p / 100) * c;
        return `
          <svg viewBox="0 0 68 68" style="filter:${glowFilter}">
            <circle cx="34" cy="34" r="28" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1" stroke-dasharray="2 3" />
            <line x1="34" y1="6" x2="34" y2="62" stroke="rgba(255,255,255,0.06)" stroke-width="1" />
            <line x1="6" y1="34" x2="62" y2="34" stroke="rgba(255,255,255,0.06)" stroke-width="1" />
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="4.5"
                    stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
                    transform="rotate(-90 34 34)" />
            ${centerText}
          </svg>`;
      }

      case "pulse-ring": {
        const r = 25;
        const c = 2 * Math.PI * r;
        const off = c - (p / 100) * c;
        return `
          <svg viewBox="0 0 68 68" style="filter:${glowFilter}">
            <circle cx="34" cy="34" r="29" fill="none" stroke="${isDone ? "rgba(16,185,129,0.25)" : "rgba(220,38,38,0.22)"}" stroke-width="1.5" />
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="5" />
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="5"
                    stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
                    transform="rotate(-90 34 34)" />
            ${centerText}
          </svg>`;
      }

      case "wave-orb": {
        const fillY = 58 - (p / 100) * 48;
        const clipId = `clip-orb-${Math.random().toString(36).slice(2, 8)}`;
        return `
          <svg viewBox="0 0 68 68" style="filter:${glowFilter}">
            <defs>
              <clipPath id="${clipId}">
                <circle cx="34" cy="34" r="25" />
              </clipPath>
            </defs>
            <circle cx="34" cy="34" r="26" fill="rgba(255,255,255,0.04)" stroke="${strokeColor}" stroke-width="2.5" />
            <g clip-path="url(#${clipId})">
              <rect x="6" y="${fillY.toFixed(1)}" width="56" height="56"
                    fill="${isDone ? "rgba(16,185,129,0.35)" : "rgba(220,38,38,0.35)"}" />
            </g>
            ${centerText}
          </svg>`;
      }

      case "equalizer-arc": {
        const bars = 12;
        const activeBars = Math.round((p / 100) * bars);
        let ticks = "";
        for (let i = 0; i < bars; i++) {
          const angle = (i * 360) / bars - 90;
          const rad = (angle * Math.PI) / 180;
          const x1 = 34 + 21 * Math.cos(rad);
          const y1 = 34 + 21 * Math.sin(rad);
          const x2 = 34 + 28 * Math.cos(rad);
          const y2 = 34 + 28 * Math.sin(rad);
          const col = i < activeBars ? strokeColor : "rgba(255,255,255,0.12)";
          ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
                          stroke="${col}" stroke-width="3.2" stroke-linecap="round" />`;
        }
        return `<svg viewBox="0 0 68 68" style="filter:${glowFilter}">${ticks}${centerText}</svg>`;
      }

      case "aperture-ring": {
        const r = 25;
        const c = 2 * Math.PI * r;
        const off = c - (p / 100) * c;
        return `
          <svg viewBox="0 0 68 68" style="filter:${glowFilter}">
            <circle cx="34" cy="34" r="28" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="2" stroke-dasharray="6 4" />
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="4.5" />
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="4.5"
                    stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
                    transform="rotate(-90 34 34)" />
            ${centerText}
          </svg>`;
      }

      case "shield-grid": {
        const perim = 192;
        const off = perim - (p / 100) * perim;
        return `
          <svg viewBox="0 0 68 68" style="filter:${glowFilter}">
            <rect x="10" y="10" width="48" height="48" rx="12" fill="none"
                  stroke="rgba(255,255,255,0.09)" stroke-width="4.5" />
            <rect x="10" y="10" width="48" height="48" rx="12" fill="none"
                  stroke="${strokeColor}" stroke-width="4.5"
                  stroke-dasharray="${perim}" stroke-dashoffset="${off.toFixed(1)}" />
            ${centerText}
          </svg>`;
      }

      case "fortress-ring": {
        const r = 26;
        const c = 2 * Math.PI * r;
        const off = c - (p / 100) * c;
        return `
          <svg viewBox="0 0 68 68" style="filter:${glowFilter}">
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6" />
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="6"
                    stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
                    transform="rotate(-90 34 34)" />
            <circle cx="34" cy="34" r="19" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="1.5" />
            ${centerText}
          </svg>`;
      }

      case "sweep-arc": {
        const r = 25;
        const c = 2 * Math.PI * r;
        const off = c - (p / 100) * c;
        return `
          <svg viewBox="0 0 68 68" style="filter:${glowFilter}">
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="5" stroke-dasharray="3 2" />
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="5"
                    stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
                    transform="rotate(-90 34 34)" />
            ${centerText}
          </svg>`;
      }

      default: {
        const r = 25;
        const c = 2 * Math.PI * r;
        const off = c - (p / 100) * c;
        return `
          <svg viewBox="0 0 68 68" style="filter:${glowFilter}">
            <circle cx="34" cy="34" r="28" fill="none" stroke="rgba(220,38,38,0.22)" stroke-width="1.5" stroke-dasharray="4 4" />
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="5" />
            <circle cx="34" cy="34" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="5"
                    stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
                    transform="rotate(-90 34 34)" />
            ${centerText}
          </svg>`;
      }
    }
  }

  // ========================================================================
  // View Switching (Intake Gate vs Active Checklist)
  // ========================================================================
  function syncViewMode() {
    const intakeSec = document.getElementById("intake-section");
    const workspaceSec = document.getElementById("checklist-workspace");

    if (state.isSessionActive && state.customerName && state.laptopModel) {
      intakeSec.classList.add("hidden");
      workspaceSec.classList.remove("hidden");
      updateSessionDisplay();
      renderAll();
    } else {
      intakeSec.classList.remove("hidden");
      workspaceSec.classList.add("hidden");
      document.getElementById("form-customer").value = state.customerName || "";
      document.getElementById("form-laptop").value = state.laptopModel || "";
      document.getElementById("form-os").value = state.targetOS || "Windows 10 Pro (64-Bit)";
      document.getElementById("form-partition").value = state.partitionScheme || "GPT + UEFI (Windows 8.1 / 10 / 11 64-Bit)";
      document.getElementById("form-tech").value = state.technicianName || "Kapten Nemo";
    }
  }

  function updateSessionDisplay() {
    document.getElementById("display-unit-title").textContent =
      `${state.customerName} — ${state.laptopModel}`;
    document.getElementById("display-os-chip").textContent = `OS: ${state.targetOS}`;
    document.getElementById("display-part-chip").textContent = `Partisi: ${state.partitionScheme}`;
    document.getElementById("display-tech-chip").textContent = `Teknisi: ${state.technicianName || "Kapten Nemo"}`;

    // Print Report Header Sync
    document.getElementById("print-customer").textContent = state.customerName;
    document.getElementById("print-laptop").textContent = state.laptopModel;
    document.getElementById("print-os").textContent = state.targetOS;
    document.getElementById("print-partition").textContent = state.partitionScheme;
    document.getElementById("print-tech").textContent = state.technicianName || "Kapten Nemo";
    document.getElementById("print-date").textContent = new Date().toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  }

  // ========================================================================
  // Progress Calculations
  // ========================================================================
  function getCategoryStats(item) {
    const total = item.tasks.length;
    let done = 0;
    item.tasks.forEach((_, idx) => {
      if (state.checkedTasks[`${item.id}-t${idx}`]) done++;
    });
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);
    return { done, total, percent, isComplete: done === total && total > 0 };
  }

  function updateGlobalTelemetry() {
    let regDone = 0, regTotal = 0;
    WINSEQ_DATA.regular.forEach(item => {
      const s = getCategoryStats(item);
      regDone += s.done;
      regTotal += s.total;
    });

    let advDone = 0, advTotal = 0;
    WINSEQ_DATA.advance.forEach(item => {
      const s = getCategoryStats(item);
      advDone += s.done;
      advTotal += s.total;
    });

    let customDone = 0, customTotal = state.customApps.length;
    state.customApps.forEach(app => {
      if (app.done) customDone++;
    });

    const allDone = regDone + advDone + customDone;
    const allTotal = regTotal + advTotal + customTotal;

    const allPct = allTotal === 0 ? 0 : Math.round((allDone / allTotal) * 100);
    const regPct = regTotal === 0 ? 0 : Math.round((regDone / regTotal) * 100);
    const advPct = advTotal === 0 ? 0 : Math.round((advDone / advTotal) * 100);

    document.getElementById("master-diagram").innerHTML = renderUniqueDiagram("dual-orbit", allPct);
    document.getElementById("master-stats").innerHTML = `<strong>${allDone}</strong> / ${allTotal} Tasks Selesai (${allPct}%)`;
    const masterBar = document.getElementById("master-bar");
    masterBar.style.width = `${allPct}%`;
    masterBar.classList.toggle("is-complete", allPct === 100);

    document.getElementById("reg-diagram").innerHTML = renderUniqueDiagram("segmented-arc", regPct);
    document.getElementById("reg-stats").innerHTML = `<strong>${regDone}</strong> / ${regTotal} Tasks (14 Kategori)`;
    const regBar = document.getElementById("reg-bar");
    regBar.style.width = `${regPct}%`;
    regBar.classList.toggle("is-complete", regPct === 100);

    document.getElementById("adv-diagram").innerHTML = renderUniqueDiagram("cyber-meter", advPct);
    document.getElementById("adv-stats").innerHTML = `<strong>${advDone}</strong> / ${advTotal} Tasks (5 Tahap)`;
    const advBar = document.getElementById("adv-bar");
    advBar.style.width = `${advPct}%`;
    advBar.classList.toggle("is-complete", advPct === 100);
  }

  // ========================================================================
  // Render Category Cards
  // ========================================================================
  function createCardElement(item) {
    const stats = getCategoryStats(item);

    if (state.filter === "pending" && stats.isComplete) return null;
    if (state.filter === "completed" && !stats.isComplete) return null;

    const card = document.createElement("article");
    card.className = `glass cat-card ${stats.isComplete ? "card-completed" : ""}`;

    const tasksHtml = item.tasks
      .map((taskLabel, idx) => {
        const taskKey = `${item.id}-t${idx}`;
        const isChecked = !!state.checkedTasks[taskKey];
        return `
          <li class="task-item ${isChecked ? "checked" : ""}" data-task-key="${taskKey}">
            <input type="checkbox" class="task-checkbox" ${isChecked ? "checked" : ""} aria-label="${taskLabel}" />
            <span class="task-text">${taskLabel}</span>
          </li>
        `;
      })
      .join("");

    card.innerHTML = `
      <div>
        <div class="cat-card-top">
          <div class="cat-meta">
            <div class="cat-tags">
              <span class="seq-badge">NO. ${item.seq}</span>
              <span class="cat-tag">${item.tag}</span>
            </div>
            <h3 class="cat-title">${item.title}</h3>
          </div>
          <div class="diagram-box" title="Progress Kategori: ${stats.percent}%">
            ${renderUniqueDiagram(item.diagramType, stats.percent)}
          </div>
        </div>
        <p class="cat-info">${item.info}</p>
      </div>

      <div>
        <ul class="task-list">
          ${tasksHtml}
        </ul>
        <div class="cat-card-footer">
          <div class="task-counter">
            Task Complete: <span>${stats.done}/${stats.total}</span> (${stats.percent}%)
          </div>
          <button type="button" class="btn-quick-toggle" data-toggle-cat="${item.id}">
            ${stats.isComplete ? "✓ Selesai (Reset)" : "Tandai 100%"}
          </button>
        </div>
      </div>
    `;

    card.querySelectorAll(".task-item").forEach(li => {
      li.addEventListener("click", () => {
        const key = li.dataset.taskKey;
        state.checkedTasks[key] = !state.checkedTasks[key];
        saveState();
        renderAll();
      });
    });

    card.querySelector("[data-toggle-cat]").addEventListener("click", () => {
      const targetState = !stats.isComplete;
      item.tasks.forEach((_, idx) => {
        state.checkedTasks[`${item.id}-t${idx}`] = targetState;
      });
      saveState();
      renderAll();
    });

    return card;
  }

  function renderCustomApps() {
    const listEl = document.getElementById("custom-apps-list");
    const diagramEl = document.getElementById("custom-app-diagram");
    const total = state.customApps.length;
    const done = state.customApps.filter(a => a.done).length;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);

    diagramEl.innerHTML = renderUniqueDiagram("pulse-ring", pct);

    if (total === 0) {
      listEl.innerHTML = `<li style="font-size:0.8rem;color:var(--text-muted);padding:8px 2px;">Belum ada aplikasi tambahan request user.</li>`;
      return;
    }

    listEl.innerHTML = state.customApps
      .map(
        (app, i) => `
        <li class="task-item ${app.done ? "checked" : ""}" style="justify-content:space-between;">
          <div style="display:flex;align-items:flex-start;gap:10px;flex:1;" data-custom-idx="${i}">
            <input type="checkbox" class="task-checkbox" ${app.done ? "checked" : ""} />
            <span class="task-text">${app.name}</span>
          </div>
          <button type="button" data-del-custom="${i}" title="Hapus"
                  style="background:none;border:none;color:#f87171;cursor:pointer;font-family:var(--font-mono);font-size:0.78rem;padding:2px 6px;">
            ✕
          </button>
        </li>
      `
      )
      .join("");

    listEl.querySelectorAll("[data-custom-idx]").forEach(el => {
      el.addEventListener("click", () => {
        const idx = Number(el.dataset.customIdx);
        state.customApps[idx].done = !state.customApps[idx].done;
        saveState();
        renderAll();
      });
    });

    listEl.querySelectorAll("[data-del-custom]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.delCustom);
        state.customApps.splice(idx, 1);
        saveState();
        renderAll();
      });
    });
  }

  function renderAll() {
    const regContainer = document.getElementById("regular-grid");
    const advContainer = document.getElementById("advance-grid");

    regContainer.innerHTML = "";
    WINSEQ_DATA.regular.forEach(item => {
      const el = createCardElement(item);
      if (el) regContainer.appendChild(el);
    });

    advContainer.innerHTML = "";
    WINSEQ_DATA.advance.forEach(item => {
      const el = createCardElement(item);
      if (el) advContainer.appendChild(el);
    });

    renderCustomApps();
    updateGlobalTelemetry();
  }

  function init() {
    loadState();

    // Intake Form Submission
    document.getElementById("unit-intake-form").addEventListener("submit", e => {
      e.preventDefault();
      const cust = document.getElementById("form-customer").value.trim();
      const lap = document.getElementById("form-laptop").value.trim();
      if (!cust || !lap) return;

      state.customerName = cust;
      state.laptopModel = lap;
      state.targetOS = document.getElementById("form-os").value;
      state.partitionScheme = document.getElementById("form-partition").value;
      state.technicianName = document.getElementById("form-tech").value.trim() || "Kapten Nemo";
      state.isSessionActive = true;

      saveState();
      syncViewMode();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Edit Unit Button (Return to Intake Form keeping checklist)
    document.getElementById("btn-edit-unit").addEventListener("click", () => {
      state.isSessionActive = false;
      saveState();
      syncViewMode();
    });

    // Filter Buttons
    document.querySelectorAll(".filter-pill").forEach(pill => {
      pill.classList.toggle("active", pill.dataset.filter === state.filter);
      pill.addEventListener("click", () => {
        document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        state.filter = pill.dataset.filter;
        saveState();
        renderAll();
      });
    });

    // Add Custom App
    document.getElementById("custom-app-form").addEventListener("submit", e => {
      e.preventDefault();
      const input = document.getElementById("custom-app-input");
      const val = input.value.trim();
      if (!val) return;
      state.customApps.push({ name: val, done: false });
      input.value = "";
      saveState();
      renderAll();
    });

    // Check All
    document.getElementById("btn-complete-all").addEventListener("click", () => {
      WINSEQ_DATA.regular.forEach(item => {
        item.tasks.forEach((_, idx) => {
          state.checkedTasks[`${item.id}-t${idx}`] = true;
        });
      });
      WINSEQ_DATA.advance.forEach(item => {
        item.tasks.forEach((_, idx) => {
          state.checkedTasks[`${item.id}-t${idx}`] = true;
        });
      });
      state.customApps.forEach(app => (app.done = true));
      saveState();
      renderAll();
    });

    // New Unit / Reset Session
    document.getElementById("btn-reset-all").addEventListener("click", () => {
      if (!confirm("Reset seluruh checklist & mulai sesi baru untuk laptop pelanggan berikutnya?")) return;
      state = {
        isSessionActive: false,
        customerName: "",
        laptopModel: "",
        targetOS: "Windows 10 Pro (64-Bit)",
        partitionScheme: "GPT + UEFI (Windows 8.1 / 10 / 11 64-Bit)",
        technicianName: state.technicianName || "Kapten Nemo",
        checkedTasks: {},
        customApps: [],
        filter: "all"
      };
      saveState();
      syncViewMode();
    });

    // Print Report
    document.getElementById("btn-print").addEventListener("click", () => {
      updateSessionDisplay();
      window.print();
    });

    syncViewMode();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
