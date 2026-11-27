# IMPLEMENTATION_PLAN.md — GreenBite Frontend Architecture & Roadmap

> **Source Design:** Google Stitch Project `projects/10384141902778417604` (**GreenBite**, rebranded from `Poshan` in Stitch source screens)
> **Target Workspace:** `c:\Users\Aditi1246\greenbite` (currently empty)
> **Status:** Proposal awaiting user approval — no code written yet.

---

## 1. Proposed Tech Stack & Rationale

* **Framework:** **React 18+ with TypeScript + Vite** — lightweight, fast SPA routing for a client-first interactive nutrition tracker with zero unnecessary server complexity.
* **Routing:** **React Router (`react-router-dom`)** — maps the 8 Stitch screens cleanly to bookmarkable routes while supporting shared shell layouts (Public Landing vs. Onboarding vs. Authenticated App Shell).
* **Styling:** **Tailwind CSS (v3 or v4)** configured with the exact `Poshan Design System` theme tokens from `DESIGN.md` (`light-*`, `dark-*`, `Crimson Pro`, `Lato`, `Source Code Pro`, `gutter-*`, `rounded-*`, `transitionDuration` tokens) + `@tailwindcss/forms`.
* **Icons & Fonts:** Google Fonts (`Crimson Pro`, `Lato`, `Source Code Pro`) and `Material Symbols Outlined` (preserving exact Stitch icon names and `FILL` variation settings).
* **Brand Rebrand:** Replace all user-facing occurrences of `Poshan` with **GreenBite** (header wordmark, `<title>`, footer copy, signup confirmation) while preserving the entire visual identity, layout, typography, and color palette unchanged.
* **State & Persistence:** React Context (`GreenBiteContext`) + `localStorage` persistence (`greenbite_*` keys) for:
  * User personalization profile (weight, goal, activity level, protein/kg, regional cuisine -> computed daily & per-meal targets)
  * Daily Nutrition Log entries (Today / Yesterday + quick-added staples + AI-logged meals + recipe-logged dinners)
  * Kitchen Pantry checklist (shared between Home preview, Ingredients Library toggles, and Recipe Browser `Pantry match` badges/filters)

---

## 2. Proposed Directory Structure

```text
greenbite/
├── public/
│   └── images/                  # Local copies of the 4 Stitch food images (hero_thali, paneer_bhurji, moong_chilla, soya_bowl)
├── src/
│   ├── assets/                  # Static metadata/constants if bundled
│   ├── components/
│   │   ├── layout/
│   │   │   ├── PublicHeader.tsx         # GreenBite Home top bar
│   │   │   ├── PublicFooter.tsx         # 4-column GreenBite Home footer
│   │   │   ├── AppHeader.tsx            # Logged-in desktop sticky header + user goal pill
│   │   │   ├── MobileBottomNav.tsx      # Responsive <md sticky bottom tab bar
│   │   │   └── OnboardingHeader.tsx     # Goal Setup focused header
│   │   └── ui/
│   │       ├── Button.tsx               # button-primary, button-secondary, button-with-icon
│   │       ├── Card.tsx                 # card-elevated, card-action, card-interactive
│   │       ├── Chip.tsx                 # Filter chips, cuisine pills, segmented tabs
│   │       ├── InputField.tsx           # input-field-text, input-field-icon, textarea, select
│   │       ├── MacroProgressBar.tsx     # Reusable macro bar with tabular-nums labels
│   │       └── MacroSummaryGrid.tsx     # 4-metric P/kcal/C/F summary grid
│   ├── context/
│   │   └── GreenBiteContext.tsx         # Shared user profile, pantry state, meal log state
│   ├── data/
│   │   ├── plans.ts                     # Goal & regional cuisine meal plan presets
│   │   ├── ingredients.ts               # 24 Indian veg staples (macros, categories, default pantry)
│   │   ├── recipes.ts                   # 15 regional recipes + detailed Masala Paneer Bhurji recipe data
│   │   └── weeklyInsights.ts            # Weekly progress datasets (Current / Last week)
│   ├── pages/
│   │   ├── HomePage.tsx                 # /
│   │   ├── GoalSetupPage.tsx            # /goal-setup
│   │   ├── NutritionLogPage.tsx         # /nutrition-log
│   │   ├── AiLoggerPage.tsx             # /ai-logger
│   │   ├── RecipesPage.tsx              # /recipes
│   │   ├── RecipeDetailsPage.tsx        # /recipes/:slug (defaulting to Masala Paneer & Pea Bhurji)
│   │   ├── IngredientsLibraryPage.tsx   # /ingredients
│   │   └── WeeklyProgressPage.tsx       # /weekly-progress
│   ├── utils/
│   │   └── nutritionCalc.ts             # BMR/TDEE/macro calculation & portion scaling helpers
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                        # Tailwind directives + Material Symbols & tabular-nums rules
├── DESIGN.md
├── PROJECT_STRUCTURE.md
├── IMPLEMENTATION_PLAN.md
├── index.html
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 3. Navigation & Responsive Consolidation Decisions (For Review)

Before implementation, we recommend confirming these 3 cleanups derived from the Stitch HTML comparison:

1. **Unified Responsive Components (instead of duplicate Desktop/Mobile pages):**
   * Merge each Desktop/Mobile screen pair into **one responsive route** using Tailwind breakpoints (`< 768px` matches the `390px` Stitch mobile design; `>= 768px` / `1024px` matches the `1280px` desktop design).
2. **Unified Logged-In App Navigation:**
   * Resolve the Stitch prototype nav discrepancy by including all 5 core app destinations cleanly on logged-in pages:
     * **Desktop Header:** `Nutrition Log`, `Ingredients Library`, `Recipes`, `AI Logger`, `Weekly Insights` (plus Goal Setup reachable from the user goal pill `Rohan • 96g goal`).
     * **Mobile Bottom Bar:** `Log`, `Pantry`, `Recipes`, `AI Scan`, `Insights` (or 4-tab bar + top link — to be confirmed with user).
   * Fix the `Recipes` link on `Nutrition Log` & `Ingredients Library` to open `/recipes` (Recipe Browser), while recipe cards and the dinner gap CTA open `/recipes/:id` (Recipe Details).
3. **Home Page Routing & Image Assets:**
   * Keep `#personalize`, `#pantry`, `#recipes`, `#signup` smooth-scroll anchors on the Home nav, while wiring `Start free plan`, `Create my personalized plan`, and `Explore Indian ingredients` / `Browse all 180+ recipes` to `/goal-setup`, `/ingredients`, and `/recipes` (matching Mobile Home's routing).
   * Download/save the 4 hosted food images from `Poshan Home` into `public/images/` (`hero_thali.jpg`, `recipe_paneer_bhurji.jpg`, `recipe_moong_chilla.jpg`, `recipe_soya_bowl.jpg`) so `Recipe Browser` and `Recipe Details` have zero broken images or external link dependencies.

---

## 4. Phased Development Plan

### Phase 1: Project Scaffolding & Design System Foundation
* Initialize Vite + React + TypeScript in `c:\Users\Aditi1246\greenbite`.
* Install Tailwind CSS, `@tailwindcss/forms`, and `react-router-dom`.
* Configure `tailwind.config.ts` with all exact `Poshan Design System` colors (`light-*`, `dark-*`, `accent`, `success`, `warning`), font families, font size tokens (including `-mobile`), spacing, radii, and motion curves.
* Add Google Fonts (`Crimson Pro`, `Lato`, `Source Code Pro`, `Material Symbols Outlined`) in `index.html`.
* Save the 4 food photography assets into `public/images/`.

### Phase 2: Core UI Primitives & Layout Shells
* Build `Button`, `Card`, `Chip`, `InputField`, `MacroProgressBar`, and `MacroSummaryGrid` strictly matching Stitch classes and accessibility attributes (`aria-pressed`, `aria-selected`, `focus-visible` rings).
* Build `PublicHeader`, `PublicFooter`, `OnboardingHeader`, `AppHeader`, and `MobileBottomNav`.

### Phase 3: Shared State & Structured Datasets
* Extract exact Stitch datasets into `src/data/` (`plans.ts`, `ingredients.ts`, `recipes.ts`, `weeklyInsights.ts`).
* Implement `GreenBiteContext` with `localStorage` persistence so:
  * Updating weight/goal/cuisine in **Goal Setup** updates the active user profile & targets across **Nutrition Log** and **AppHeader**.
  * Toggling `"In my kitchen"` in **Home** or **Ingredients Library** updates the live kitchen count and `Pantry match` filters in **Recipe Browser** & **Recipe Details**.
  * Quick-adding staples, logging from **AI Logger**, or clicking `"Log to Today's Dinner"` in **Recipe Details** updates **Today's Nutrition Log** totals in real time.

### Phase 4: Page Implementation (All 8 Responsive Screens)
1. **Home Page (`/`):** Hero + embedded thali bar, interactive Goal/Cuisine meal preview, interactive Pantry preview, 3-card recipe showcase, signup CTA card.
2. **Goal Setup (`/goal-setup`):** Weight slider, goal/activity/protein/cuisine selectors, live BMR/TDEE/per-meal calculator.
3. **Daily Nutrition Log (`/nutrition-log`):** Date switcher, 4 macro KPI cards, 4 meal slot logs, Quick-add sidebar, dynamic dinner protein-gap card.
4. **AI Thali Scanner & Voice Logger (`/ai-logger`):** Photo/Voice mode tabs, sample prompt chips, meal slot selector, dish portion multipliers (`0.5x`, `1x`, `1.5x`), live macro summary, log action.
5. **Recipe Browser (`/recipes`):** Live search, quick filter chips (`25g+ protein`, `Under 20 min`, `Pantry match`), cuisine chips, 15-recipe responsive grid.
6. **Recipe Details (`/recipes/:slug`):** Portion scaler (`1x`, `1.25x`, `2x`), live macro bar, pantry-matched ingredients list, numbered cooking steps, dinner log action.
7. **Food Ingredients Library (`/ingredients`):** Search, 6 category filters, 24 staples with per-100g macros and pantry toggle state.
8. **Weekly Progress & Insights (`/weekly-progress`):** Week switcher (`This week` / `Last week`), 4 KPI cards, 7-day vertical bar chart, top protein sources, snack insight card.

### Phase 5: Verification & Polish
* Verify desktop (`1280px`), tablet (`768px`), and mobile (`390px`) responsive layouts against all 16 Stitch HTML screens.
* Verify keyboard navigation, focus states, `tabular-nums` alignment, zero broken images, and clean production build (`npm run build`).
