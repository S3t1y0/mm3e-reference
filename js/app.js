/**
 * Mutants & Masterminds 3e SRD Quick Reference Controller
 * Manages theme/unit preferences, synchronized group/section/search state,
 * layout-specific section rendering, live Rank/Measure/DC calculator,
 * and keyboard-accessible tablist and modal focus trapping.
 */

const state = {
    theme: "light",
    unit: "imperial",
    group: "all",
    section: "all",
    query: "",
    calcMode: "travel",
    calcValues: {
        travelSolve: "distance",
        speedRank: 0,
        timeRank: 9,
        distRank: 9,
        strRank: 4,
        massRank: 0,
        effectRank: 8,
        dcType: "damage",
        rollTotal: ""
    },
    openContext: null
};

let lastFocusedElement = null;

try {
    const savedTheme = localStorage.getItem("mm3e_theme");
    if (savedTheme === "light" || savedTheme === "dark") {
        state.theme = savedTheme;
    }
    const savedUnit = localStorage.getItem("mm3e_unit_system");
    if (savedUnit === "imperial" || savedUnit === "metric") {
        state.unit = savedUnit;
    }
} catch (e) {
    // Ignore storage access errors in restricted contexts
}

document.documentElement.dataset.theme = state.theme;

document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function formatUnitText(text, unit = state.unit) {
    if (!text) return "";
    return String(text).replace(/\{([^|{}]+)\|([^|{}]+)\}/g, (_, imp, met) => (
        unit === "metric" ? met : imp
    ));
}

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function initApp() {
    const loadingState = document.getElementById("loading-state");
    const errorState = document.getElementById("error-state");
    const reloadBtn = document.getElementById("reload-btn");
    const searchInput = document.getElementById("search-input");
    const searchClear = document.getElementById("search-clear");
    const emptyClearBtn = document.getElementById("empty-state-clear-btn");
    const emptyAllBtn = document.getElementById("empty-state-all-btn");

    const brandHomeBtn = document.getElementById("brand-home-btn");

    const modal = document.getElementById("modal");
    const modalBackdrop = document.getElementById("modal-backdrop");
    const modalCloseBtn = document.getElementById("modal-close-btn");

    if (reloadBtn) {
        reloadBtn.addEventListener("click", () => window.location.reload());
    }

    initThemeToggle();
    initUnitToggle();

    try {
        if (typeof SECTIONS_DATA === "undefined" || !Array.isArray(SECTIONS_DATA) || typeof SECTION_GROUPS === "undefined") {
            throw new Error("SECTIONS_DATA is missing or invalid.");
        }
        renderAll();
        if (loadingState) loadingState.style.display = "none";
    } catch (err) {
        if (loadingState) loadingState.style.display = "none";
        if (errorState) errorState.style.display = "flex";
        return;
    }

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            state.query = e.target.value.trim().toLowerCase();
            if (searchClear) {
                searchClear.style.display = state.query.length > 0 ? "inline-flex" : "none";
            }
            renderAll();
        });
    }

    if (searchClear) {
        searchClear.addEventListener("click", () => clearSearch(true));
    }

    if (emptyClearBtn) {
        emptyClearBtn.addEventListener("click", () => clearSearch(true));
    }

    if (emptyAllBtn) {
        emptyAllBtn.addEventListener("click", () => {
            state.group = "all";
            state.section = "all";
            renderAll();
        });
    }

    if (brandHomeBtn) {
        brandHomeBtn.addEventListener("click", () => {
            state.group = "all";
            state.section = "all";
            if (state.query) {
                clearSearch(false);
            } else {
                renderAll();
            }
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    if (modalBackdrop) {
        modalBackdrop.addEventListener("click", closeModal);
    }
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", closeModal);
    }
    if (modal) {
        modal.addEventListener("keydown", handleModalKeydown);
    }

    window.addEventListener("keydown", (e) => {
        const tag = document.activeElement ? document.activeElement.tagName : "";
        const isTypingField = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

        if (e.key === "/" && !isTypingField && !isModalOpen()) {
            e.preventDefault();
            if (searchInput) searchInput.focus();
        } else if (e.key === "Escape" && isModalOpen()) {
            closeModal();
        }
    });
}

function clearSearch(focusInput = false) {
    const searchInput = document.getElementById("search-input");
    const searchClear = document.getElementById("search-clear");
    state.query = "";
    if (searchInput) {
        searchInput.value = "";
        if (focusInput) searchInput.focus();
    }
    if (searchClear) {
        searchClear.style.display = "none";
    }
    renderAll();
}

/* Theme & Unit Toggles */
function initThemeToggle() {
    const container = document.getElementById("theme-toggle");
    if (!container) return;
    container.querySelectorAll(".seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const nextTheme = btn.dataset.theme;
            if (nextTheme && nextTheme !== state.theme) {
                state.theme = nextTheme;
                document.documentElement.dataset.theme = nextTheme;
                try {
                    localStorage.setItem("mm3e_theme", nextTheme);
                } catch (e) {}
                updateSegmentedUI("#theme-toggle", "theme", nextTheme);
            }
        });
    });
    updateSegmentedUI("#theme-toggle", "theme", state.theme);
}

function initUnitToggle() {
    const container = document.getElementById("unit-toggle");
    if (!container) return;
    container.querySelectorAll(".seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const nextUnit = btn.dataset.unit;
            if (nextUnit && nextUnit !== state.unit) {
                state.unit = nextUnit;
                try {
                    localStorage.setItem("mm3e_unit_system", nextUnit);
                } catch (e) {}
                updateSegmentedUI("#unit-toggle", "unit", nextUnit);
                renderAll();
                if (isModalOpen() && state.openContext) {
                    populateModalContent(state.openContext.item, state.openContext.section);
                }
            }
        });
    });
    updateSegmentedUI("#unit-toggle", "unit", state.unit);
}

function updateSegmentedUI(selector, dataKey, activeVal) {
    const container = document.querySelector(selector);
    if (!container) return;
    container.querySelectorAll(".seg-btn").forEach((btn) => {
        const isActive = btn.dataset[dataKey] === activeVal;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
}

/* Matching Helpers */
function itemMatchesQuery(item, q) {
    if (!q) return true;
    const fields = [
        item.title,
        item.type,
        item.mechanicTag,
        item.upgrade,
        item.subtitle,
        item.requirement,
        item.reference,
        ...(item.bullets || []),
        ...(item.components || [])
    ];
    if (item.inlineTable) {
        fields.push(item.inlineTable.caption);
        fields.push(...(item.inlineTable.headers || []));
        (item.inlineTable.rows || []).forEach((r) => fields.push(...r));
    }
    const joined = fields.filter(Boolean).join(" ");
    const impText = formatUnitText(joined, "imperial").toLowerCase();
    const metText = formatUnitText(joined, "metric").toLowerCase();
    return impText.includes(q) || metText.includes(q);
}

function getMatchingRankIndices(sec, q) {
    const impRows = sec.tables && sec.tables.imperial ? sec.tables.imperial : [];
    const metRows = sec.tables && sec.tables.metric ? sec.tables.metric : [];
    const indices = [];
    for (let i = 0; i < impRows.length; i++) {
        if (!q) {
            indices.push(i);
            continue;
        }
        const imp = impRows[i];
        const met = metRows[i] || imp;
        const haystack = `rank ${imp.rank} ${imp.time} ${imp.distance} ${imp.mass} ${imp.volume} ${met.distance} ${met.mass} ${met.volume}`.toLowerCase();
        if (haystack.includes(q)) {
            indices.push(i);
        }
    }
    return indices;
}

function getSectionMatchCount(sec, q) {
    if (sec.type === "table" || sec.layout === "measurements") {
        return getMatchingRankIndices(sec, q).length;
    }
    return (sec.items || []).filter((item) => itemMatchesQuery(item, q)).length;
}

/* Master Render */
function renderAll() {
    renderGroupTabs();
    renderSubnavStrip();
    renderMainSections();
    updateCanvasHeader();
}

function getTargetSections() {
    if (state.group === "all") return SECTIONS_DATA;
    const groupSecs = SECTIONS_DATA.filter((s) => s.group === state.group);
    if (state.section === "all") return groupSecs;
    return groupSecs.filter((s) => s.id === state.section);
}

function renderGroupTabs() {
    const container = document.getElementById("group-tabs");
    if (!container) return;

    const totalMatches = SECTIONS_DATA.reduce((sum, sec) => sum + getSectionMatchCount(sec, state.query), 0);
    const tabs = [
        { id: "all", label: "All Rules", count: totalMatches },
        ...SECTION_GROUPS.map((g) => {
            const count = SECTIONS_DATA
                .filter((s) => s.group === g.id)
                .reduce((sum, sec) => sum + getSectionMatchCount(sec, state.query), 0);
            return { id: g.id, label: g.label, count };
        })
    ];

    container.innerHTML = tabs.map((t) => {
        const isActive = state.group === t.id;
        return `
            <button
                type="button"
                class="group-tab ${isActive ? "active" : ""}"
                role="tab"
                data-group="${t.id}"
                aria-selected="${isActive ? "true" : "false"}"
                tabindex="${isActive ? "0" : "-1"}"
            >
                <span>${escapeHtml(t.label)}</span>
                <span class="group-tab-count">${t.count}</span>
            </button>
        `;
    }).join("");

    const tabButtons = Array.from(container.querySelectorAll(".group-tab"));
    tabButtons.forEach((btn, idx) => {
        btn.addEventListener("click", () => {
            const nextGroup = btn.dataset.group;
            if (!nextGroup) return;
            state.group = nextGroup;
            state.section = "all";
            renderAll();
        });

        btn.addEventListener("keydown", (e) => {
            let nextIdx = null;
            if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabButtons.length;
            else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
            else if (e.key === "Home") nextIdx = 0;
            else if (e.key === "End") nextIdx = tabButtons.length - 1;

            if (nextIdx !== null) {
                e.preventDefault();
                const targetBtn = tabButtons[nextIdx];
                state.group = targetBtn.dataset.group;
                state.section = "all";
                renderAll();
                const refreshed = container.querySelector(`.group-tab[data-group="${state.group}"]`);
                if (refreshed) refreshed.focus();
            }
        });
    });
}

function renderSubnavStrip() {
    const strip = document.getElementById("subnav-strip");
    if (!strip) return;

    if (state.group === "all") {
        strip.style.display = "none";
        strip.innerHTML = "";
        return;
    }

    const activeGroup = SECTION_GROUPS.find((g) => g.id === state.group);
    const groupSections = SECTIONS_DATA.filter((s) => s.group === state.group);
    const groupTotal = groupSections.reduce((sum, sec) => sum + getSectionMatchCount(sec, state.query), 0);

    let html = `
        <button type="button" class="subnav-btn ${state.section === "all" ? "active" : ""}" data-section="all" aria-pressed="${state.section === "all" ? "true" : "false"}">
            <span>All ${escapeHtml(activeGroup ? activeGroup.label : "Group")}</span>
            <span class="subnav-count">${groupTotal}</span>
        </button>
    `;

    groupSections.forEach((sec) => {
        const count = getSectionMatchCount(sec, state.query);
        const isActive = state.section === sec.id;
        html += `
            <button type="button" class="subnav-btn ${isActive ? "active" : ""}" data-section="${sec.id}" aria-pressed="${isActive ? "true" : "false"}">
                <span>${escapeHtml(sec.title)}</span>
                <span class="subnav-count">${count}</span>
            </button>
        `;
    });

    strip.innerHTML = html;
    strip.style.display = "flex";

    strip.querySelectorAll(".subnav-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const secId = btn.dataset.section;
            if (!secId) return;
            state.section = secId;
            renderAll();
        });
    });
}

function updateCanvasHeader() {
    const titleEl = document.getElementById("page-title");
    const metaEl = document.getElementById("page-meta");
    const subEl = document.getElementById("page-subtitle");
    if (!titleEl || !metaEl || !subEl) return;

    if (state.group === "all") {
        const visibleSections = SECTIONS_DATA.filter((sec) => getSectionMatchCount(sec, state.query) > 0);
        const totalEntries = visibleSections.reduce((sum, sec) => sum + getSectionMatchCount(sec, state.query), 0);
        titleEl.textContent = state.query ? `Search: "${state.query}"` : "Rules Quick Reference";
        metaEl.textContent = `${visibleSections.length} sections, ${totalEntries} entries`;
        subEl.textContent = "Core action economy, combat maneuvers, conditions, damage, hazards, equipment, and ranks from the Mutants & Masterminds 3e SRD.";
    } else if (state.section === "all") {
        const activeGroup = SECTION_GROUPS.find((g) => g.id === state.group);
        const groupSections = SECTIONS_DATA.filter((s) => s.group === state.group);
        const visibleSections = groupSections.filter((s) => getSectionMatchCount(s, state.query) > 0);
        const totalEntries = visibleSections.reduce((sum, s) => sum + getSectionMatchCount(s, state.query), 0);
        titleEl.textContent = activeGroup ? activeGroup.label : "Rules Quick Reference";
        metaEl.textContent = `${visibleSections.length} sections, ${totalEntries} entries`;
        subEl.textContent = `Showing ${groupSections.map((s) => s.title).join(", ")}.`;
    } else {
        const activeSec = SECTIONS_DATA.find((s) => s.id === state.section);
        if (activeSec) {
            const count = getSectionMatchCount(activeSec, state.query);
            titleEl.textContent = activeSec.title;
            metaEl.textContent = `${count} entries`;
            const rawSub = (activeSec.subtitles && activeSec.subtitles[state.unit]) || activeSec.subtitle;
            subEl.textContent = formatUnitText(rawSub);
        }
    }
}

function renderMainSections() {
    const container = document.getElementById("sections-container");
    const emptyState = document.getElementById("empty-state");
    const emptyDesc = document.getElementById("empty-state-desc");
    const emptyAllBtn = document.getElementById("empty-state-all-btn");
    if (!container) return;

    container.innerHTML = "";

    const targetSections = getTargetSections();
    const visibleSections = targetSections.filter((s) => getSectionMatchCount(s, state.query) > 0);

    if (visibleSections.length === 0) {
        if (emptyState) {
            emptyState.style.display = "flex";
            const totalAnywhere = SECTIONS_DATA.reduce((sum, s) => sum + getSectionMatchCount(s, state.query), 0);
            const isFiltered = state.group !== "all" || state.section !== "all";
            if (emptyDesc) {
                emptyDesc.textContent = state.query
                    ? `No rules matched "${state.query}" in ${isFiltered ? "this view" : "any section"}.`
                    : "No rules available in this view.";
            }
            if (emptyAllBtn) {
                if (isFiltered && totalAnywhere > 0) {
                    emptyAllBtn.style.display = "inline-flex";
                    emptyAllBtn.textContent = `Search all rules (${totalAnywhere} matches)`;
                } else {
                    emptyAllBtn.style.display = "none";
                }
            }
        }
        return;
    }

    if (emptyState) emptyState.style.display = "none";

    visibleSections.forEach((sec) => {
        container.appendChild(buildSectionElement(sec));
    });
}

function buildSectionElement(sec) {
    const sectionEl = document.createElement("section");
    sectionEl.className = "rule-section";
    sectionEl.id = `section-${sec.id}`;

    const rawSub = (sec.subtitles && sec.subtitles[state.unit]) || sec.subtitle || "";
    const headerHtml = `
        <div class="section-header">
            <div class="section-heading-group">
                <h2 class="section-title">${escapeHtml(sec.title)}</h2>
                <p class="section-subtitle">${escapeHtml(formatUnitText(rawSub))}</p>
            </div>
            ${sec.limit ? `<span class="section-limit">${escapeHtml(formatUnitText(sec.limit))}</span>` : ""}
        </div>
    `;
    sectionEl.innerHTML = headerHtml;

    if (sec.layout === "measurements") {
        renderMeasurementsContent(sectionEl, sec);
        return sectionEl;
    }

    const matchingItems = (sec.items || []).filter((item) => itemMatchesQuery(item, state.query));

    if (sec.layout === "maneuver-table") {
        renderManeuverTable(sectionEl, sec, matchingItems);
    } else if (sec.layout === "modifier-list") {
        renderModifierList(sectionEl, sec, matchingItems);
    } else if (sec.layout === "condition-index") {
        renderConditionGrid(sectionEl, sec, matchingItems);
    } else if (sec.layout === "damage-ladder") {
        renderDamageLadder(sectionEl, sec, matchingItems);
    } else if (sec.layout === "metacurrency-pair") {
        renderActionGrid(sectionEl, sec, matchingItems);
    } else if (sec.layout === "hazard-list" || sec.layout === "gear-list") {
        renderHazardOrGearGrid(sectionEl, sec, matchingItems);
    } else {
        renderActionGrid(sectionEl, sec, matchingItems);
    }

    return sectionEl;
}

function createRuleButton(item, sec, extraClass = "rule-trigger") {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = extraClass;
    btn.setAttribute("aria-haspopup", "dialog");

    const tagHtml = item.mechanicTag
        ? `<span class="mechanic-tag">${escapeHtml(formatUnitText(item.mechanicTag))}</span>`
        : "";
    const reqHtml = item.requirement
        ? `<span class="req-inline">Requires condition or trait</span>`
        : "";

    btn.innerHTML = `
        <div class="rule-trigger-top">
            <span class="rule-title">${escapeHtml(formatUnitText(item.title))}</span>
            ${tagHtml}
        </div>
        <span class="rule-summary">${escapeHtml(formatUnitText(item.subtitle || ""))}</span>
        ${reqHtml}
    `;

    btn.addEventListener("click", () => openModal(item, sec, btn));
    return btn;
}

function renderActionGrid(sectionEl, sec, items) {
    const grid = document.createElement("div");
    grid.className = "action-grid";
    items.forEach((item) => grid.appendChild(createRuleButton(item, sec)));
    sectionEl.appendChild(grid);
}

function renderCompactList(sectionEl, sec, items) {
    const list = document.createElement("div");
    list.className = "compact-list";
    items.forEach((item) => list.appendChild(createRuleButton(item, sec)));
    sectionEl.appendChild(list);
}

function renderManeuverTable(sectionEl, sec, items) {
    const wrap = document.createElement("div");
    wrap.className = "maneuver-table-wrap";

    const table = document.createElement("table");
    table.className = "maneuver-table";
    table.innerHTML = `
        <thead>
            <tr>
                <th>Maneuver</th>
                <th>Modifier / Check</th>
                <th>Advantage Upgrade or Condition</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    const tbody = table.querySelector("tbody");

    items.forEach((item) => {
        const tr = document.createElement("tr");

        const tdName = document.createElement("td");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "maneuver-row-btn";
        btn.setAttribute("aria-haspopup", "dialog");
        btn.textContent = formatUnitText(item.title);
        btn.addEventListener("click", () => openModal(item, sec, btn));
        const subSpan = document.createElement("span");
        subSpan.className = "maneuver-sub";
        subSpan.textContent = formatUnitText(item.subtitle || "");
        tdName.appendChild(btn);
        tdName.appendChild(subSpan);

        const tdTrade = document.createElement("td");
        tdTrade.className = "maneuver-trade";
        tdTrade.textContent = formatUnitText(item.mechanicTag || "-");

        const tdUp = document.createElement("td");
        tdUp.textContent = formatUnitText(item.upgrade || item.type || "-");

        tr.appendChild(tdName);
        tr.appendChild(tdTrade);
        tr.appendChild(tdUp);
        tbody.appendChild(tr);
    });

    wrap.appendChild(table);
    sectionEl.appendChild(wrap);
}

function renderModifierList(sectionEl, sec, items) {
    const list = document.createElement("div");
    list.className = "modifier-list";

    items.forEach((item) => {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "modifier-row";
        row.setAttribute("aria-haspopup", "dialog");
        row.innerHTML = `
            <span class="modifier-row-title">${escapeHtml(formatUnitText(item.title))}</span>
            <span class="modifier-row-tag">${escapeHtml(formatUnitText(item.mechanicTag || ""))}</span>
            <span class="modifier-row-desc">${escapeHtml(formatUnitText(item.subtitle || ""))}</span>
        `;
        row.addEventListener("click", () => openModal(item, sec, row));
        list.appendChild(row);
    });

    sectionEl.appendChild(list);
}

function renderConditionGrid(sectionEl, sec, items) {
    const grid = document.createElement("div");
    grid.className = "condition-grid";

    items.forEach((item) => {
        const card = document.createElement("div");
        card.className = "condition-card";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "condition-card-btn";
        btn.setAttribute("aria-haspopup", "dialog");
        btn.innerHTML = `
            <div class="rule-trigger-top">
                <span class="rule-title">${escapeHtml(formatUnitText(item.title))}</span>
                <span class="mechanic-tag">${escapeHtml(formatUnitText(item.mechanicTag || ""))}</span>
            </div>
            <span class="rule-summary">${escapeHtml(formatUnitText(item.subtitle || ""))}</span>
        `;
        btn.addEventListener("click", () => openModal(item, sec, btn));
        card.appendChild(btn);

        if (item.components && item.components.length > 0) {
            const chipsWrap = document.createElement("div");
            chipsWrap.className = "component-chips";
            item.components.forEach((compName) => {
                const chip = document.createElement("button");
                chip.type = "button";
                chip.className = "component-chip";
                chip.textContent = compName;
                chip.setAttribute("aria-label", `Inspect basic condition: ${compName}`);
                chip.addEventListener("click", () => openBasicConditionByName(compName, chip));
                chipsWrap.appendChild(chip);
            });
            card.appendChild(chipsWrap);
        }

        grid.appendChild(card);
    });

    sectionEl.appendChild(grid);
}

function openBasicConditionByName(conditionName, triggerEl) {
    const basicSec = SECTIONS_DATA.find((s) => s.id === "basic-conditions");
    if (!basicSec) return;
    const match = basicSec.items.find((it) => it.title.toLowerCase() === conditionName.toLowerCase());
    if (match) {
        openModal(match, basicSec, triggerEl);
    }
}

function renderDamageLadder(sectionEl, sec, items) {
    const ladderItems = items.filter((it) => it.ladder);
    const otherItems = items.filter((it) => !it.ladder);

    if (ladderItems.length > 0) {
        const ladder = document.createElement("div");
        ladder.className = "damage-ladder";

        ladderItems.forEach((item) => {
            const step = document.createElement("button");
            step.type = "button";
            const isSevere = item.title.includes("4th");
            step.className = `damage-step ${isSevere ? "step-severe" : ""}`;
            step.setAttribute("aria-haspopup", "dialog");
            step.innerHTML = `
                <span class="damage-degree">${escapeHtml(item.degree || "")}</span>
                <span class="damage-step-title">${escapeHtml(item.title)}</span>
                <span class="mechanic-tag">${escapeHtml(formatUnitText(item.mechanicTag || ""))}</span>
                <span class="damage-step-desc">${escapeHtml(formatUnitText(item.subtitle || ""))}</span>
            `;
            step.addEventListener("click", () => openModal(item, sec, step));
            ladder.appendChild(step);
        });

        sectionEl.appendChild(ladder);
    }

    if (otherItems.length > 0) {
        const support = document.createElement("div");
        support.className = "damage-supporting";
        otherItems.forEach((item) => support.appendChild(createRuleButton(item, sec)));
        sectionEl.appendChild(support);
    }
}

function renderHazardOrGearGrid(sectionEl, sec, items) {
    const grid = document.createElement("div");
    grid.className = "hazard-grid";

    const tableItems = [];
    items.forEach((item) => {
        grid.appendChild(createRuleButton(item, sec));
        if (item.inlineTable) {
            tableItems.push(item);
        }
    });

    tableItems.forEach((item) => {
        const refCard = document.createElement("div");
        refCard.className = "inline-ref-card";
        refCard.innerHTML = `
            <div class="inline-ref-header">
                <span class="rule-title">${escapeHtml(formatUnitText(item.inlineTable.caption))}</span>
                <span class="mechanic-tag">${escapeHtml(item.reference)}</span>
            </div>
            ${buildInlineTableHtml(item.inlineTable)}
        `;
        grid.appendChild(refCard);
    });

    sectionEl.appendChild(grid);
}

function buildInlineTableHtml(tableDef) {
    const headers = (tableDef.headers || []).map((h) => `<th>${escapeHtml(formatUnitText(h))}</th>`).join("");
    const rows = (tableDef.rows || []).map((row) => {
        const cells = row.map((cell) => `<td>${escapeHtml(formatUnitText(cell))}</td>`).join("");
        return `<tr>${cells}</tr>`;
    }).join("");
    return `
        <table class="inline-ref-table">
            <thead><tr>${headers}</tr></thead>
            <tbody>${rows}</tbody>
        </table>
    `;
}

/* Measurements Table & Live Rank Calculator */
function renderMeasurementsContent(sectionEl, sec) {
    const calcPanel = buildCalculatorPanel(sec);
    sectionEl.appendChild(calcPanel);

    if (sec.formulas && sec.formulas.length > 0) {
        const strip = document.createElement("div");
        strip.className = "formulas-strip";
        sec.formulas.forEach((f) => {
            const pill = document.createElement("div");
            pill.className = "formula-pill";
            pill.innerHTML = `<strong>${escapeHtml(f.label)}:</strong> ${escapeHtml(f.formula)}`;
            strip.appendChild(pill);
        });
        sectionEl.appendChild(strip);
    }

    const rows = (sec.tables && sec.tables[state.unit]) || [];
    const matchingIndices = getMatchingRankIndices(sec, state.query);

    const wrap = document.createElement("div");
    wrap.className = "ranks-table-wrap";

    const table = document.createElement("table");
    table.className = "ranks-table";
    table.innerHTML = `
        <thead>
            <tr>
                <th class="num">Rank</th>
                <th>Mass</th>
                <th>Time</th>
                <th>Distance</th>
                <th>Volume</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");
    matchingIndices.forEach((idx) => {
        const row = rows[idx];
        if (!row) return;
        const tr = document.createElement("tr");
        if (row.rank === "0") tr.className = "benchmark-row";
        tr.innerHTML = `
            <td class="num rank-cell" data-label="Rank">${escapeHtml(row.rank)}</td>
            <td data-label="Mass">${escapeHtml(row.mass)}</td>
            <td data-label="Time">${escapeHtml(row.time)}</td>
            <td data-label="Distance">${escapeHtml(row.distance)}</td>
            <td data-label="Volume">${escapeHtml(row.volume)}</td>
        `;
        tbody.appendChild(tr);
    });

    wrap.appendChild(table);
    sectionEl.appendChild(wrap);
}

function buildCalculatorPanel(sec) {
    const panel = document.createElement("div");
    panel.className = "calc-panel";

    const header = document.createElement("div");
    header.className = "calc-header";
    header.innerHTML = `<span class="calc-title">Rank, Measure &amp; DC Calculator</span>`;

    const tabs = document.createElement("div");
    tabs.className = "calc-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Calculator Modes");

    const modes = [
        { id: "travel", label: "Travel Distance & Time" },
        { id: "throw", label: "Throwing Distance" },
        { id: "dc", label: "Resistance & Damage DC" }
    ];

    modes.forEach((m) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `calc-tab-btn ${state.calcMode === m.id ? "active" : ""}`;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", state.calcMode === m.id ? "true" : "false");
        btn.textContent = m.label;
        btn.addEventListener("click", () => {
            state.calcMode = m.id;
            renderCalculatorBody(bodyEl, sec);
            tabs.querySelectorAll(".calc-tab-btn").forEach((b, idx) => {
                const active = modes[idx].id === state.calcMode;
                b.classList.toggle("active", active);
                b.setAttribute("aria-selected", active ? "true" : "false");
            });
        });
        tabs.appendChild(btn);
    });

    header.appendChild(tabs);
    panel.appendChild(header);

    const bodyEl = document.createElement("div");
    bodyEl.className = "calc-body";
    renderCalculatorBody(bodyEl, sec);
    panel.appendChild(bodyEl);

    return panel;
}

function buildRankOptionsHtml(rows, fieldKey, selectedRank) {
    return rows.map((r) => {
        const rankNum = parseInt(r.rank, 10);
        const sel = rankNum === selectedRank ? "selected" : "";
        return `<option value="${rankNum}" ${sel}>Rank ${r.rank} (${escapeHtml(r[fieldKey])})</option>`;
    }).join("");
}

function findRankRow(rows, rankNum) {
    return rows.find((r) => parseInt(r.rank, 10) === rankNum) || null;
}

function renderCalculatorBody(bodyEl, sec) {
    const rows = (sec.tables && sec.tables[state.unit]) || [];
    const v = state.calcValues;

    if (state.calcMode === "travel") {
        bodyEl.innerHTML = `
            <div class="calc-inputs">
                <div class="calc-field">
                    <label for="calc-travel-solve">Solve for</label>
                    <select id="calc-travel-solve" class="calc-select">
                        <option value="distance" ${v.travelSolve === "distance" ? "selected" : ""}>Distance (Speed + Time)</option>
                        <option value="time" ${v.travelSolve === "time" ? "selected" : ""}>Time (Distance - Speed)</option>
                    </select>
                </div>
                <div class="calc-field">
                    <label for="calc-speed-rank">Speed Rank</label>
                    <select id="calc-speed-rank" class="calc-select">
                        ${buildRankOptionsHtml(rows, "distance", v.speedRank)}
                    </select>
                </div>
                ${v.travelSolve === "distance" ? `
                    <div class="calc-field">
                        <label for="calc-time-rank">Time Rank</label>
                        <select id="calc-time-rank" class="calc-select">
                            ${buildRankOptionsHtml(rows, "time", v.timeRank)}
                        </select>
                    </div>
                ` : `
                    <div class="calc-field">
                        <label for="calc-dist-rank">Distance Rank</label>
                        <select id="calc-dist-rank" class="calc-select">
                            ${buildRankOptionsHtml(rows, "distance", v.distRank)}
                        </select>
                    </div>
                `}
            </div>
            <div class="calc-result" aria-live="polite" id="calc-result-box"></div>
        `;

        const solveSel = bodyEl.querySelector("#calc-travel-solve");
        const speedSel = bodyEl.querySelector("#calc-speed-rank");
        const timeSel = bodyEl.querySelector("#calc-time-rank");
        const distSel = bodyEl.querySelector("#calc-dist-rank");

        solveSel.addEventListener("change", (e) => {
            v.travelSolve = e.target.value;
            renderCalculatorBody(bodyEl, sec);
        });
        speedSel.addEventListener("change", (e) => {
            v.speedRank = parseInt(e.target.value, 10);
            updateTravelOutput(bodyEl, rows);
        });
        if (timeSel) {
            timeSel.addEventListener("change", (e) => {
                v.timeRank = parseInt(e.target.value, 10);
                updateTravelOutput(bodyEl, rows);
            });
        }
        if (distSel) {
            distSel.addEventListener("change", (e) => {
                v.distRank = parseInt(e.target.value, 10);
                updateTravelOutput(bodyEl, rows);
            });
        }
        updateTravelOutput(bodyEl, rows);
        return;
    }

    if (state.calcMode === "throw") {
        bodyEl.innerHTML = `
            <div class="calc-inputs">
                <div class="calc-field">
                    <label for="calc-str-rank">Strength Rank (Lift Capacity)</label>
                    <select id="calc-str-rank" class="calc-select">
                        ${buildRankOptionsHtml(rows, "mass", v.strRank)}
                    </select>
                </div>
                <div class="calc-field">
                    <label for="calc-mass-rank">Object Mass Rank</label>
                    <select id="calc-mass-rank" class="calc-select">
                        ${buildRankOptionsHtml(rows, "mass", v.massRank)}
                    </select>
                </div>
            </div>
            <div class="calc-result" aria-live="polite" id="calc-result-box"></div>
        `;

        bodyEl.querySelector("#calc-str-rank").addEventListener("change", (e) => {
            v.strRank = parseInt(e.target.value, 10);
            updateThrowOutput(bodyEl, rows);
        });
        bodyEl.querySelector("#calc-mass-rank").addEventListener("change", (e) => {
            v.massRank = parseInt(e.target.value, 10);
            updateThrowOutput(bodyEl, rows);
        });
        updateThrowOutput(bodyEl, rows);
        return;
    }

    // Mode: dc
    bodyEl.innerHTML = `
        <div class="calc-inputs">
            <div class="calc-field">
                <label for="calc-dc-type">Effect Type</label>
                <select id="calc-dc-type" class="calc-select">
                    <option value="damage" ${v.dcType === "damage" ? "selected" : ""}>Damage (DC 15 + Rank)</option>
                    <option value="other" ${v.dcType === "other" ? "selected" : ""}>Other Effect (DC 10 + Rank)</option>
                </select>
            </div>
            <div class="calc-field">
                <label for="calc-effect-rank">Effect Rank (0-30)</label>
                <input id="calc-effect-rank" type="number" class="calc-number" min="0" max="30" value="${v.effectRank}" />
            </div>
            <div class="calc-field">
                <label for="calc-roll-total">Resistance Check Total (optional)</label>
                <input id="calc-roll-total" type="number" class="calc-number" placeholder="e.g. 17" value="${escapeHtml(v.rollTotal)}" />
            </div>
        </div>
        <div class="calc-result" aria-live="polite" id="calc-result-box"></div>
    `;

    bodyEl.querySelector("#calc-dc-type").addEventListener("change", (e) => {
        v.dcType = e.target.value;
        updateDcOutput(bodyEl);
    });
    bodyEl.querySelector("#calc-effect-rank").addEventListener("input", (e) => {
        const parsed = parseInt(e.target.value, 10);
        v.effectRank = Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(30, parsed));
        updateDcOutput(bodyEl);
    });
    bodyEl.querySelector("#calc-roll-total").addEventListener("input", (e) => {
        v.rollTotal = e.target.value.trim();
        updateDcOutput(bodyEl);
    });
    updateDcOutput(bodyEl);
}

function updateTravelOutput(bodyEl, rows) {
    const box = bodyEl.querySelector("#calc-result-box");
    const v = state.calcValues;
    if (!box) return;

    if (v.travelSolve === "distance") {
        const distRank = v.speedRank + v.timeRank;
        const row = findRankRow(rows, distRank);
        const valueText = row ? `Rank ${distRank}: ${row.distance}` : `Distance Rank ${distRank}`;
        const noteText = row
            ? `Speed ${v.speedRank} + Time ${v.timeRank} = Distance Rank ${distRank}`
            : `Rank ${distRank} is outside the -5 to 30 table (each +/-1 rank doubles or halves).`;
        box.innerHTML = `
            <span class="calc-result-label">Calculated Distance</span>
            <span class="calc-result-value">${escapeHtml(valueText)}</span>
            <span class="calc-result-note">${escapeHtml(noteText)}</span>
        `;
    } else {
        const timeRank = v.distRank - v.speedRank;
        const row = findRankRow(rows, timeRank);
        const valueText = row ? `Rank ${timeRank}: ${row.time}` : `Time Rank ${timeRank}`;
        const noteText = row
            ? `Distance ${v.distRank} - Speed ${v.speedRank} = Time Rank ${timeRank}`
            : `Rank ${timeRank} is outside the -5 to 30 table (each +/-1 rank doubles or halves).`;
        box.innerHTML = `
            <span class="calc-result-label">Calculated Time</span>
            <span class="calc-result-value">${escapeHtml(valueText)}</span>
            <span class="calc-result-note">${escapeHtml(noteText)}</span>
        `;
    }
}

function updateThrowOutput(bodyEl, rows) {
    const box = bodyEl.querySelector("#calc-result-box");
    const v = state.calcValues;
    if (!box) return;

    const throwRank = v.strRank - v.massRank;
    const row = findRankRow(rows, throwRank);
    let valueText = row ? `Rank ${throwRank}: ${row.distance}` : `Distance Rank ${throwRank}`;
    let noteText = `Strength ${v.strRank} - Mass ${v.massRank} = Distance Rank ${throwRank}`;

    if (throwRank < -5) {
        valueText = `Rank ${throwRank} (Below -5)`;
        noteText = "Below Rank -5 on table; object is too heavy to throw any meaningful distance.";
    } else if (throwRank > 30) {
        noteText = "Exceeds Rank 30 on table (each +1 rank doubles throwing distance).";
    }

    box.innerHTML = `
        <span class="calc-result-label">Throwing Distance</span>
        <span class="calc-result-value">${escapeHtml(valueText)}</span>
        <span class="calc-result-note">${escapeHtml(noteText)}</span>
    `;
}

function updateDcOutput(bodyEl) {
    const box = bodyEl.querySelector("#calc-result-box");
    const v = state.calcValues;
    if (!box) return;

    const base = v.dcType === "damage" ? 15 : 10;
    const dc = base + v.effectRank;

    let noteText = v.dcType === "damage"
        ? `DC 15 + Damage ${v.effectRank}. Enter a Toughness total to see degree.`
        : `DC 10 + Effect ${v.effectRank}. Enter a resistance total to see degree.`;

    if (v.rollTotal !== "" && !Number.isNaN(Number(v.rollTotal))) {
        const total = Number(v.rollTotal);
        const diff = total - dc;
        if (diff >= 0) {
            const deg = Math.floor(diff / 5) + 1;
            noteText = `Success (${deg} degree${deg > 1 ? "s" : ""}): Resisted (${total} vs. DC ${dc}).`;
        } else {
            const missBy = dc - total;
            const deg = Math.floor((missBy - 1) / 5) + 1;
            if (v.dcType === "damage") {
                const outcomes = {
                    1: "1st Degree: -1 Toughness penalty",
                    2: "2nd Degree: Dazed 1 round + -1 Toughness",
                    3: "3rd Degree: Staggered + -1 Toughness",
                    4: "4th Degree: Incapacitated"
                };
                const label = outcomes[Math.min(deg, 4)];
                noteText = `Failed by ${missBy}: ${label}.`;
            } else {
                noteText = `Failed by ${missBy} (${deg} degree${deg > 1 ? "s" : ""} of failure).`;
            }
        }
    }

    box.innerHTML = `
        <span class="calc-result-label">Resistance Difficulty Class</span>
        <span class="calc-result-value">DC ${dc}</span>
        <span class="calc-result-note">${escapeHtml(noteText)}</span>
    `;
}

/* Modal Dialog & Focus Trap */
function isModalOpen() {
    const modal = document.getElementById("modal");
    return Boolean(modal && modal.classList.contains("modal-visible"));
}

function openModal(item, section, triggerEl) {
    lastFocusedElement = triggerEl || document.activeElement;
    state.openContext = { item, section };

    populateModalContent(item, section);

    const modal = document.getElementById("modal");
    const closeBtn = document.getElementById("modal-close-btn");
    if (modal) {
        modal.classList.add("modal-visible");
        document.body.classList.add("modal-open");
        if (closeBtn) closeBtn.focus();
    }
}

function populateModalContent(item, section) {
    const secLabel = document.getElementById("modal-context-section");
    const titleEl = document.getElementById("modal-title");
    const typeEl = document.getElementById("modal-type");
    const subEl = document.getElementById("modal-subtitle");
    const reqBox = document.getElementById("modal-requirement-box");
    const reqText = document.getElementById("modal-requirement-text");
    const compBox = document.getElementById("modal-components");
    const bulletsEl = document.getElementById("modal-bullets");
    const tableWrap = document.getElementById("modal-inline-table-wrap");
    const refEl = document.getElementById("modal-reference");

    if (secLabel) secLabel.textContent = section.title;
    if (titleEl) titleEl.textContent = formatUnitText(item.title);
    if (typeEl) typeEl.textContent = formatUnitText(item.type || "Rule");
    if (subEl) subEl.textContent = formatUnitText(item.subtitle || "");

    if (reqBox && reqText) {
        if (item.requirement) {
            reqText.textContent = formatUnitText(item.requirement);
            reqBox.style.display = "flex";
        } else {
            reqBox.style.display = "none";
            reqText.textContent = "";
        }
    }

    if (compBox) {
        if (item.components && item.components.length > 0) {
            compBox.innerHTML = `<span class="modal-components-label">Includes:</span>`;
            item.components.forEach((compName) => {
                const chip = document.createElement("button");
                chip.type = "button";
                chip.className = "component-chip";
                chip.textContent = compName;
                chip.addEventListener("click", () => {
                    openBasicConditionByName(compName, lastFocusedElement);
                });
                compBox.appendChild(chip);
            });
            compBox.style.display = "flex";
        } else {
            compBox.style.display = "none";
            compBox.innerHTML = "";
        }
    }

    if (bulletsEl) {
        bulletsEl.innerHTML = (item.bullets || [])
            .map((b) => `<li>${escapeHtml(formatUnitText(b))}</li>`)
            .join("");
    }

    if (tableWrap) {
        if (item.inlineTable) {
            tableWrap.innerHTML = buildInlineTableHtml(item.inlineTable);
            tableWrap.style.display = "block";
        } else {
            tableWrap.innerHTML = "";
            tableWrap.style.display = "none";
        }
    }

    if (refEl) {
        refEl.textContent = item.reference || "MM3e SRD";
    }
}

function closeModal() {
    const modal = document.getElementById("modal");
    if (!isModalOpen()) return;
    if (modal) modal.classList.remove("modal-visible");
    document.body.classList.remove("modal-open");
    state.openContext = null;

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
        lastFocusedElement = null;
    }
}

function handleModalKeydown(e) {
    if (e.key !== "Tab") return;
    const container = document.getElementById("modal-container");
    if (!container) return;

    const focusables = Array.from(container.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter((el) => el.offsetParent !== null);

    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
    }
}
