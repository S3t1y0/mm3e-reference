/**
 * Mutants & Masterminds 3e Quick Reference Controller
 * Implements Demiplane design specifications and accessibility standards.
 */

let currentUnit = "metric";
let currentTheme = "dark";
let lastFocusedElement = null;

try {
    const savedUnit = localStorage.getItem("mm3e_unit_system");
    if (savedUnit === "metric" || savedUnit === "imperial") currentUnit = savedUnit;

    const savedTheme = localStorage.getItem("mm3e_theme");
    if (savedTheme === "light" || savedTheme === "dark") currentTheme = savedTheme;
} catch (e) {
    // Gracefully handle sandboxed local storage restrictions
}

document.documentElement.dataset.theme = currentTheme;

document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    const mainContainer = document.getElementById("sections-container");
    const filterPillsContainer = document.getElementById("filter-pills");
    const searchInput = document.getElementById("search-input");
    const searchClear = document.getElementById("search-clear");
    const emptyStateClearBtn = document.getElementById("empty-state-clear-btn");
    const modal = document.getElementById("modal");
    const modalBackdrop = document.getElementById("modal-backdrop");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const loadingState = document.getElementById("loading-state");
    const errorState = document.getElementById("error-state");

    initThemeToggle();
    initUnitToggle();

    try {
        if (typeof SECTIONS_DATA === "undefined" || !Array.isArray(SECTIONS_DATA)) {
            throw new Error("SECTIONS_DATA is not defined");
        }

        renderSections(mainContainer);
        renderFilterPills(filterPillsContainer);

        if (loadingState) {
            loadingState.style.display = "none";
        }
    } catch (err) {
        if (loadingState) loadingState.style.display = "none";
        if (errorState) errorState.style.display = "block";
        return;
    }

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const query = e.target.value.trim().toLowerCase();
            if (searchClear) {
                searchClear.style.display = query.length > 0 ? "flex" : "none";
            }
            filterItems(query);
        });
    }

    if (searchClear) {
        searchClear.addEventListener("click", () => {
            clearSearch();
        });
    }

    if (emptyStateClearBtn) {
        emptyStateClearBtn.addEventListener("click", () => {
            clearSearch();
        });
    }

    function clearSearch() {
        if (searchInput) {
            searchInput.value = "";
            searchInput.focus();
        }
        if (searchClear) {
            searchClear.style.display = "none";
        }
        filterItems("");
    }

    // Global keyboard shortcuts: '/' focuses search, 'Escape' closes modal dialog
    window.addEventListener("keydown", (e) => {
        if (e.key === "/" && document.activeElement !== searchInput) {
            e.preventDefault();
            if (searchInput) searchInput.focus();
        } else if (e.key === "Escape") {
            closeModal();
        }
    });

    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
}

function initThemeToggle() {
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        const buttons = themeToggle.querySelectorAll(".theme-btn");
        buttons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const theme = btn.dataset.theme;
                if (theme && theme !== currentTheme) {
                    setTheme(theme);
                }
            });
        });
    }
    updateThemeButtonsUI(currentTheme);
}

function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.dataset.theme = theme;
    try {
        localStorage.setItem("mm3e_theme", theme);
    } catch (e) {}

    updateThemeButtonsUI(theme);
}

function updateThemeButtonsUI(theme) {
    document.querySelectorAll(".theme-btn").forEach((b) => {
        const isActive = b.dataset.theme === theme;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
}

function initUnitToggle() {
    const unitToggle = document.getElementById("unit-toggle");
    if (unitToggle) {
        const buttons = unitToggle.querySelectorAll(".unit-btn");
        buttons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const unit = btn.dataset.unit;
                if (unit && unit !== currentUnit) {
                    setUnitSystem(unit);
                }
            });
        });
    }
    updateUnitButtonsUI(currentUnit);
}

function updateUnitButtonsUI(unit) {
    document.querySelectorAll(".unit-btn").forEach((b) => {
        const isActive = b.dataset.unit === unit;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
}

function setUnitSystem(unit) {
    currentUnit = unit;
    try {
        localStorage.setItem("mm3e_unit_system", unit);
    } catch (e) {}

    updateUnitButtonsUI(unit);

    const ranksSec = SECTIONS_DATA ? SECTIONS_DATA.find((s) => s.id === "ranks") : null;
    if (ranksSec) {
        const subEl = document.getElementById("subtitle-ranks");
        if (subEl) {
            subEl.textContent = (ranksSec.subtitles && ranksSec.subtitles[unit]) || ranksSec.subtitle;
        }

        const tbody = document.querySelector("#section-ranks .ranks-table tbody");
        if (tbody) {
            const rows = (ranksSec.tables && ranksSec.tables[unit]) || ranksSec.table;
            renderRanksTableBody(tbody, rows);
        }
    }

    const searchInput = document.getElementById("search-input");
    if (searchInput && searchInput.value.trim()) {
        filterItems(searchInput.value.trim().toLowerCase());
    }
}

function renderRanksTableBody(tbody, rows) {
    if (!tbody || !rows) return;
    tbody.innerHTML = "";
    rows.forEach((row) => {
        const tr = document.createElement("tr");
        const isBenchmark = row.rank === "0";
        if (isBenchmark) tr.className = "benchmark-row";
        tr.dataset.search = `${row.rank} ${row.time} ${row.distance} ${row.mass} ${row.volume}`.toLowerCase();

        tr.innerHTML = `
            <td>
                <span class="rank-badge ${isBenchmark ? 'benchmark' : ''}">${row.rank}</span>
            </td>
            <td>${row.time}</td>
            <td>${row.distance}</td>
            <td>${row.mass}</td>
            <td>${row.volume}</td>
        `;
        tbody.appendChild(tr);
    });
}

function renderSections(container) {
    if (!container || !SECTIONS_DATA) return;
    container.innerHTML = "";

    SECTIONS_DATA.forEach((sec) => {
        const sectionEl = document.createElement("section");
        sectionEl.id = `section-${sec.id}`;
        sectionEl.className = "section-container";
        sectionEl.dataset.sectionId = sec.id;
        sectionEl.style.borderTop = `3px solid ${sec.color}`;

        const titleBar = document.createElement("div");
        titleBar.className = "section-title";
        titleBar.innerHTML = `
            <div class="section-title-left">
                <span class="section-indicator-pip" style="background-color: ${sec.color};" aria-hidden="true"></span>
                <h2 class="section-title-text">${sec.title}</h2>
            </div>
            <span class="section-limit" style="border-color: ${sec.color}40; color: var(--cat-${sec.id}-text, ${sec.color});">${sec.limit || ""}</span>
        `;

        const contentBox = document.createElement("div");
        contentBox.className = "section-content";

        const initialSubtitle = (sec.subtitles && sec.subtitles[currentUnit]) || sec.subtitle;
        if (initialSubtitle) {
            const sub = document.createElement("p");
            sub.className = "section-subtitle";
            sub.id = `subtitle-${sec.id}`;
            sub.textContent = initialSubtitle;
            contentBox.appendChild(sub);
        }

        if (sec.type === "table" && (sec.tables || sec.table)) {
            sectionEl.dataset.type = "table";

            if (sec.formulas && sec.formulas.length > 0) {
                const formulasBox = document.createElement("div");
                formulasBox.className = "rank-formulas-container";
                sec.formulas.forEach((f) => {
                    const chip = document.createElement("div");
                    chip.className = "formula-chip";
                    chip.innerHTML = `
                        <span class="formula-chip-label">${f.label}:</span>
                        <span>${f.formula}</span>
                    `;
                    formulasBox.appendChild(chip);
                });
                contentBox.appendChild(formulasBox);
            }

            const tableWrapper = document.createElement("div");
            tableWrapper.className = "ranks-table-wrapper";

            const table = document.createElement("table");
            table.className = "ranks-table";
            table.innerHTML = `
                <thead>
                    <tr>
                        <th style="width: 90px;">Rank</th>
                        <th>Time</th>
                        <th>Distance</th>
                        <th>Mass</th>
                        <th>Volume</th>
                    </tr>
                </thead>
                <tbody></tbody>
            `;

            const tbody = table.querySelector("tbody");
            const initialRows = (sec.tables && sec.tables[currentUnit]) || sec.table;
            renderRanksTableBody(tbody, initialRows);

            tableWrapper.appendChild(table);
            contentBox.appendChild(tableWrapper);
        } else if (sec.items) {
            const grid = document.createElement("div");
            grid.className = "items-grid";

            sec.items.forEach((item) => {
                const itemEl = createItemElement(item, sec);
                grid.appendChild(itemEl);
            });

            contentBox.appendChild(grid);
        }

        sectionEl.appendChild(titleBar);
        sectionEl.appendChild(contentBox);
        container.appendChild(sectionEl);
    });
}

function createItemElement(item, section) {
    const itemEl = document.createElement("div");
    itemEl.className = "item";
    itemEl.tabIndex = 0;
    itemEl.setAttribute("role", "button");
    itemEl.setAttribute("aria-haspopup", "dialog");
    itemEl.dataset.title = item.title.toLowerCase();
    itemEl.dataset.desc = (item.subtitle || "").toLowerCase();
    itemEl.dataset.keywords = (item.bullets || []).join(" ").toLowerCase();
    if (item.requirement) {
        itemEl.dataset.req = item.requirement.toLowerCase();
    }

    // Distinguish flagship combat actions for visual hierarchy
    const isFlagship = ["attack-close", "attack-ranged", "defend", "damage", "reroll"].includes(item.icon);
    if (isFlagship) {
        itemEl.dataset.prominent = "true";
    }

    const iconHtml = typeof get_icon_html === "function" ? get_icon_html(item.icon) : "";
    const reqBadge = item.requirement
        ? `<span class="item-req-tag"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> Req</span>`
        : "";

    itemEl.innerHTML = `
        <div class="item-icon" style="border-color: ${section.color}35; color: ${section.color};">
            ${iconHtml}
        </div>
        <div class="item-text-container">
            <div class="item-title-row">
                <span class="item-title">${item.title}</span>
                ${reqBadge}
            </div>
            <div class="item-desc">${item.subtitle || ""}</div>
        </div>
    `;

    itemEl.addEventListener("click", () => {
        openModal(item, section, itemEl);
    });

    itemEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModal(item, section, itemEl);
        }
    });

    return itemEl;
}

function renderFilterPills(container) {
    if (!container || !SECTIONS_DATA) return;
    container.innerHTML = "";

    const allPill = document.createElement("button");
    allPill.type = "button";
    allPill.className = "filter-pill active";
    allPill.setAttribute("role", "tab");
    allPill.setAttribute("aria-selected", "true");
    allPill.textContent = "All Categories";
    allPill.addEventListener("click", () => {
        setActivePill(allPill);
        showAllSections();
    });
    container.appendChild(allPill);

    SECTIONS_DATA.forEach((sec) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "filter-pill";
        pill.setAttribute("role", "tab");
        pill.setAttribute("aria-selected", "false");
        pill.textContent = sec.title;
        pill.addEventListener("click", () => {
            setActivePill(pill);
            filterByCategory(sec.id);
        });
        container.appendChild(pill);
    });
}

function setActivePill(activePill) {
    document.querySelectorAll(".filter-pill").forEach((p) => {
        p.classList.remove("active");
        p.setAttribute("aria-selected", "false");
    });
    activePill.classList.add("active");
    activePill.setAttribute("aria-selected", "true");
}

function showAllSections() {
    document.querySelectorAll(".section-container").forEach((sec) => {
        sec.style.display = "flex";
    });
    const emptyState = document.getElementById("empty-state");
    if (emptyState) emptyState.style.display = "none";
}

function filterByCategory(sectionId) {
    document.querySelectorAll(".section-container").forEach((sec) => {
        if (sec.dataset.sectionId === sectionId) {
            sec.style.display = "flex";
            sec.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
            sec.style.display = "none";
        }
    });
    const emptyState = document.getElementById("empty-state");
    if (emptyState) emptyState.style.display = "none";
}

function filterItems(query) {
    const sections = document.querySelectorAll(".section-container");
    const emptyState = document.getElementById("empty-state");
    const emptyStateDesc = document.getElementById("error-state-desc-search");
    let totalVisibleItems = 0;

    sections.forEach((sec) => {
        if (sec.dataset.type === "table") {
            const rows = sec.querySelectorAll(".ranks-table tbody tr");
            let matchingRows = 0;
            rows.forEach((row) => {
                const searchStr = row.dataset.search || "";
                if (!query || searchStr.includes(query)) {
                    row.style.display = "";
                    matchingRows++;
                } else {
                    row.style.display = "none";
                }
            });
            const isVisible = (!query || matchingRows > 0);
            sec.style.display = isVisible ? "flex" : "none";
            if (isVisible) totalVisibleItems += matchingRows;
            return;
        }

        const items = sec.querySelectorAll(".item");
        let visibleCount = 0;

        items.forEach((item) => {
            const title = item.dataset.title || "";
            const desc = item.dataset.desc || "";
            const keywords = item.dataset.keywords || "";
            const req = item.dataset.req || "";

            if (!query || title.includes(query) || desc.includes(query) || keywords.includes(query) || req.includes(query)) {
                item.style.display = "flex";
                visibleCount++;
            } else {
                item.style.display = "none";
            }
        });

        sec.style.display = visibleCount > 0 ? "flex" : "none";
        totalVisibleItems += visibleCount;
    });

    if (emptyState) {
        if (totalVisibleItems === 0 && query.length > 0) {
            emptyState.style.display = "block";
            if (emptyStateDesc) {
                emptyStateDesc.textContent = `No rules, actions, or measurements found matching "${query}".`;
            }
        } else {
            emptyState.style.display = "none";
        }
    }
}

function openModal(item, section, triggerEl) {
    lastFocusedElement = triggerEl || document.activeElement;

    const modal = document.getElementById("modal");
    const modalContainer = document.getElementById("modal-container");
    const modalCategoryPip = document.getElementById("modal-category-pip");
    const modalTitle = document.getElementById("modal-title");
    const modalType = document.getElementById("modal-type");
    const modalSubtitle = document.getElementById("modal-subtitle");
    const modalRequirementBox = document.getElementById("modal-requirement-box");
    const modalRequirementText = document.getElementById("modal-requirement-text");
    const modalBullets = document.getElementById("modal-bullets");
    const modalReference = document.getElementById("modal-reference");
    const modalCloseBtn = document.getElementById("modal-close-btn");

    if (modalContainer) {
        modalContainer.style.borderColor = `${section.color}50`;
    }

    if (modalCategoryPip) {
        modalCategoryPip.style.backgroundColor = section.color;
    }

    if (modalTitle) {
        modalTitle.textContent = item.title;
    }

    if (modalType) {
        modalType.textContent = item.type || "";
        modalType.style.borderColor = `${section.color}40`;
        modalType.style.color = `var(--cat-${section.id}-text, ${section.color})`;
    }

    if (modalSubtitle) {
        modalSubtitle.textContent = item.subtitle || "";
    }

    if (modalRequirementBox && modalRequirementText) {
        if (item.requirement) {
            modalRequirementText.innerHTML = item.requirement;
            modalRequirementBox.style.display = "block";
        } else {
            modalRequirementBox.style.display = "none";
            modalRequirementText.textContent = "";
        }
    }

    if (modalBullets) {
        if (item.bullets && item.bullets.length > 0) {
            modalBullets.innerHTML = item.bullets
                .map((b) => `<p>${b}</p>`)
                .join("<hr>");
        } else {
            modalBullets.innerHTML = "";
        }
    }

    if (modalReference) {
        modalReference.textContent = item.reference || "Hero's Handbook 3e";
    }

    if (modal) {
        modal.classList.add("modal-visible");
        document.body.classList.add("modal-open");
        if (modalCloseBtn) modalCloseBtn.focus();
    }
}

function closeModal() {
    const modal = document.getElementById("modal");
    if (modal) {
        modal.classList.remove("modal-visible");
    }
    document.body.classList.remove("modal-open");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
        lastFocusedElement = null;
    }
}
