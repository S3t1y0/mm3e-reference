# Mutants & Masterminds 3e Quick Reference - Design System

Based on the **Demiplane** tabletop gaming interface specification ([demiplane.com-design.md](file:///c:/Users/Caniago/Downloads/Tes/mm3e-refrence/demiplane.com-design.md)).

## 1. Dials & Tone
- **Dial:** `ENERGY 2 (Balanced) / RHYTHM 2 (Consistent with functional breaks) / MOTION 1 (Restrained)`
- **Reading as:** Information-dense tabletop RPG rules cheat sheet for Mutants & Masterminds 3e, engineered for players and Game Masters requiring immediate lookup during gameplay.
- **Mood:** Atmospheric superhero gaming hub: cinematic, precise, reliable, high-contrast.

## 2. Color System
The palette centers around Demiplane sapphire blue, deep atmospheric midnight, and neutral slate, supplemented by functional category accents calibrated for WCAG AA contrast.

### Core Brand Tokens
- **Primary Brand (`--color-primary`):** `#006fb8` (Saturated sapphire blue for primary interactive highlights and active states).
- **Primary Strong (`--color-primary-strong`):** `#005a96` (Deeper blue for hover states).
- **Primary Soft (`--color-primary-soft`):** `#2a8fd6` (Accessible focus rings, glowing accents, and active markers).
- **Overlay & Scrim (`--color-overlay`):** `#0b1020` (Atmospheric deep midnight base).

### Theme Foundations (Dark Mode - Default)
- **Page Background:** `#080d1a`
- **Surface / Nav:** `rgba(11, 16, 32, 0.9)`
- **Card Background:** `#0f172a`
- **Card Content Area:** `#0b1122`
- **Border Subtle:** `rgba(255, 255, 255, 0.08)`
- **Border Card:** `rgba(255, 255, 255, 0.12)`
- **Text Primary:** `#f8fafc` (Contrast > 15:1)
- **Text Secondary:** `#94a3b8` (Contrast > 6.9:1)
- **Text Muted:** `#cbd5e1` (Contrast > 11:1, exceeds 4.5:1 WCAG AA)

### Theme Foundations (Light Mode - Support)
- **Page Background:** `#f8fafc`
- **Surface / Nav:** `rgba(255, 255, 255, 0.95)`
- **Card Background:** `#ffffff`
- **Card Content Area:** `#f1f5f9`
- **Border Subtle:** `#e2e8f0`
- **Border Card:** `#cbd5e1`
- **Text Primary:** `#0f172a` (Contrast > 14:1)
- **Text Secondary:** `#334155` (Contrast > 9:1)
- **Text Muted:** `#475569` (Contrast > 6.5:1)

### Rule Category Accents (All adjusted for WCAG AA >= 4.5:1 text on dark & light)
- **Movement:** `#f59e0b` (Dark text: `#fbbf24`, Light text: `#b45309`)
- **Standard Action:** `#ef4444` (Dark text: `#f87171`, Light text: `#b91c1c`)
- **Free Action:** `#10b981` (Dark text: `#34d399`, Light text: `#047857`)
- **Reaction:** `#06b6d4` (Dark text: `#22d3ee`, Light text: `#0e7490`)
- **Combat Maneuvers:** `#8b5cf6` (Dark text: `#c4b5fd`, Light text: `#6d28d9`)
- **Tactical Modifiers:** `#14b8a6` (Dark text: `#2dd4bf`, Light text: `#0f766e`)
- **Basic Conditions:** `#f43f5e` (Dark text: `#fb7185`, Light text: `#be123c`)
- **Combined Conditions:** `#e11d48` (Dark text: `#fda4af`, Light text: `#9f1239`)
- **Damage & Toughness:** `#d946ef` (Dark text: `#f0abfc`, Light text: `#a21caf`)
- **Hero Points:** `#eab308` (Dark text: `#fde047`, Light text: `#a16207`) - Finite narrative token reserves.
- **Extra Effort:** `#0284c7` (Dark text: `#38bdf8`, Light text: `#0369a1`) - Superhuman physical/power strain causing fatigue.
- **Hazards:** `#f97316` (Dark text: `#fb923c`, Light text: `#c2410c`)
- **Equipment & Gear:** `#6366f1` (Dark text: `#a5b4fc`, Light text: `#3730a3`) - Mundane gear, ranged weapons, throwing rules, and gadget systems.
- **Ranks / Tables:** `#006fb8` (Dark text: `#60a5fa`, Light text: `#005a96`)

## 3. Typography
- **Headings & UI Labels:** `Barlow` (700 Bold, 600 SemiBold) - Compact, assertive gaming voice with slight condensed profile.
- **Body, Subtitles & Metadata:** `Roboto` (400 Regular, 500 Medium) - Utilitarian readability for dense mechanical text.
- **Measurements & Numerical Tables:** `JetBrains Mono` / Tabular Numeral formatting for strict numerical alignment.

## 4. Layout & Rhythm (RHYTHM 2)
- Fixed navigation bar with dual toggle controls (Metric/Imperial + Dark/Light) and instant search.
- Filter pills as keyboard-navigable tablist with active blue indicator.
- Functional section differentiation:
  - **Standard Actions & Maneuvers:** Feature flag tags showing action economy and modifier trade-offs.
  - **Conditions:** Grouped or tagged by severity degrees (Impaired vs Disabled vs Incapacitated).
  - **Ranks:** Tabular layout with formula chips.

## 5. Accessibility & Touch Standards
- Minimum tap target of 44x44px on all touchscreen controls.
- Keyboard navigation across all interactive cards (`tabindex="0"`, `role="button"`), filter buttons, and dialogs.
- Clear `:focus-visible` indicator (3px `#2a8fd6` ring with 2px offset).
