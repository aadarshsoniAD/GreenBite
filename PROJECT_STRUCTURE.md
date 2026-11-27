# PROJECT_STRUCTURE.md — GreenBite Application Structure & Navigation

> **Stitch Project:** `projects/10384141902778417604` (`GreenBite`)
> **Application Brand:** **GreenBite** (rebranded from `Poshan` in the Stitch source screens) — Personalized Indian Vegetarian Protein & Nutrition Tracker
> **Total Screens:** 16 screens (8 Desktop at `1280px` + 8 Mobile at `390px`) + 1 Design System canvas instance (`Poshan Design System`)

---

## 1. Screen Inventory

| # | Screen Name | Desktop Node & Size | Mobile Node & Size | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **GreenBite Home** *(Stitch: Poshan Home)* | `node_8394615458398016224` (`1280×3373`) | `node_15772309245889561189` (`390×1800`) | Marketing landing page, interactive goal/cuisine meal preview, kitchen staple selector, featured recipes, and signup form |
| 2 | **Personalization & Goal Setup** | `node_4663419783166720145` (`1280×1305`) | `node_151965427041271226` (`390×1029`) | Onboarding calculator: weight slider, goal, activity level, protein per kg, regional cuisine -> live daily & 4-meal macro breakdown |
| 3 | **Daily Nutrition Log** | `node_16214679533212887470` (`1280×1409`) | `node_16315595074860873426` (`390×1121`) | Core daily dashboard: 4 macro KPI cards, Yesterday/Today switcher, 4 meal slot logs, Quick Add staples, and Dinner protein-gap recommendation |
| 4 | **AI Thali Scanner & Voice Logger** | `node_5856800513888814014` (`1280×1024`) | `node_6071669629701251651` (`390×884`) | Multimodal meal logging via Thali photo scan or Voice/Text description, detected dish list with portion multipliers (`0.5x`, `1x`, `1.5x`), meal slot selector, and log action |
| 5 | **Recipe Browser** | `node_9105229876161717293` (`1280×3045`) | `node_16901031349345804658` (`390×2094`) | Searchable, filterable 15-recipe catalog (`All`, `25g+ protein`, `Under 20 min`, `Pantry match`) + regional cuisine filters |
| 6 | **Personalized Recipe Details** | `node_9117728844586245739` (`1280×1310`) | `node_14678627093824137641` (`390×1056`) | Detailed recipe view (*Masala Paneer & Pea Bhurji*), portion scaler (`1x`, `1.25x`, `2x`), live macro bar, pantry-matched ingredient checklist, cooking steps, and "Log to Today's Dinner" CTA |
| 7 | **Food Ingredients Library** | `node_4723714418634533396` (`1280×2312`) | `node_3413657979567246290` (`390×1798`) | Searchable database of Indian vegetarian staples (24 items desktop / 18 items mobile), category filter chips, per-100g macros, and "In my kitchen" pantry toggles |
| 8 | **Weekly Progress & Insights** | `node_3282629597111679971` (`1280×1024`) | `node_18206614547950812346` (`390×884`) | 7-day protein analytics: This week / Last week toggle, 4 KPI cards, 7-day vertical bar chart, top Indian protein sources breakdown, and actionable snack insight |

---

## 2. Detailed Page Breakdown

### 2.1 GreenBite Home (`Home`)
* **Desktop (`1280×3373`):**
  1. **Sticky Header:** `GreenBite` logo (`eco`), anchor links (`Personalize`, `Indian Pantry`, `Recipes`, `Get started`), `Sign in` + `Start free plan` CTAs.
  2. **Hero (12-col: 6+6):** Headline (`display-lg`), subcopy, `Create my personalized plan` + `Explore Indian ingredients` buttons, 3 grounded stats (`450+` ingredients, `180+` recipes, `4` cuisines), and 4:3 hero thali photo card with embedded `Today's Thali Balance` bar (`34.5g Protein`, `510 kcal`).
  3. **Personalized Plan Preview (`#personalize`):** Goal tabs (`Muscle & Strength`, `Fat Loss & Tone`, `Balanced Family`), Cuisine chips (`North Indian`, `South Indian`, `Gujarati & Jain`), 4-col macro summary card with progress bars + 8-col `2×2` meal preview grid (Breakfast, Lunch, Evening, Dinner).
  4. **Indian Household Pantry (`#pantry`, 5+7 cols):** Selected staple counter + unlocked recipe count card, and interactive `2×4` toggle grid of 8 staples with protein per 100g.
  5. **Everyday Recipes (`#recipes`):** 3-column recipe card showcase (*Masala Paneer & Pea Bhurji*, *Paneer-Stuffed Moong Chilla*, *Soya & Rajma Masala Bowl*).
  6. **Sign-Up CTA Banner (`#signup`):** `bg-light-primary` rounded banner with checklist and embedded account creation form (`Full name`, `Email address`, `Build my personalized plan`).
  7. **4-Column Footer:** Brand summary, `Product`, `Cuisines`, `Account`.
* **Mobile (`390×1800`):** Compact header (`GreenBite` + `Start free`), stacked hero with thali card and full-width CTAs, simplified goal switcher + single summary card, horizontal thumbnail recipe cards linking to Recipe Details, and full-bleed signup section.

### 2.2 Personalization & Goal Setup (`GoalSetup`)
* **Desktop (`1280×1305`):**
  * **Header:** Logo + `Step 1 of 1 • Personalize your plan` + `Skip to Nutrition Log`.
  * **Left 5 Cols (Inputs):** Weight slider (`40–120 kg`), Primary goal (`Muscle gain`, `Balanced`, `Fat loss`), Activity level (`Lightly`, `Moderately`, `Very active`), Protein target (`0.9g/kg`, `1.3g/kg`, `1.6g/kg`), Regional cuisine (`North Indian`, `South Indian`, `Gujarati & Jain`, `Maharashtrian`).
  * **Right 7 Cols (Live Output):** 4-box daily target (`Protein`, `Calories`, `Carbs`, `Fats`), 4 meal breakdown cards (`Breakfast 25%`, `Lunch 35%`, `Evening Snack 15%`, `Dinner 25%`) with region-specific Indian dish suggestions + `View recipe` links, and bottom CTAs (`Save plan & open Nutrition Log`, `Check my kitchen pantry`).
* **Mobile (`390×1029`):** Compact bar with `Skip`, condensed inputs (weight slider, `0.9/1.3/1.6 g/kg` protein, `North/South Indian` cuisine), 4-col summary strip, stacked meal cards, and full-width `Save & open Nutrition Log` CTA.

### 2.3 Daily Nutrition Log (`NutritionLog`)
* **Desktop (`1280×1409`):**
  * **Logged-in Header:** Brand, 3 nav links (`Nutrition Log` active, `Ingredients Library`, `Recipes`), user pill (`RK` / `Rohan • 96g goal`).
  * **Top Controls:** Title + `Yesterday` / `Today, 21 Nov` segmented toggle.
  * **4 KPI Cards:** Protein (`70g / 96g`), Calories (`1,370 / 2,150 kcal`), Complex Carbs (`164g / 245g`), Healthy Fats (`38g / 62g`) with progress bars.
  * **Main Workspace (8+4 cols):** Left 4 meal slot cards (`Breakfast`, `Lunch`, `Evening Snack`, `Dinner` with empty state linking to `RecipeDetails`); Right aside with `Quick add Indian staple` (4 buttons adding directly to Evening Snack) and `Close tonight's protein gap` card (`26g left` -> `Open personalized recipe`).
* **Mobile (`390×1121`):** 2-column KPI grid (Protein & Calories), horizontal quick-add pills, stacked meal cards, and sticky 3-tab bottom bar (`Log`, `Pantry`, `Recipes`).

### 2.4 AI Thali Scanner & Voice Logger (`AiMealLogger`)
* **Desktop (`1280×1024`):**
  * **Header:** 4 nav links (`Nutrition Log`, `Ingredients Library`, `Recipes`, `AI Logger` active).
  * **Top Bar:** Title + mode tabs (`Thali photo`, `Voice / Text`).
  * **Left 6 Cols:** Either `Captured thali` (4:3 photo + `4 dishes detected` badge) or `Describe what you ate` (textarea + 2 sample prompt chips + `Estimate macros` button).
  * **Right 6 Cols:** `Detected dishes & macros` + meal slot `<select>` (`Lunch`, `Dinner`, `Breakfast`, `Evening Snack`), dish rows with `0.5x` / `1x` / `1.5x` multiplier pills, 4-col meal macro summary, and `Log meal to Today's Nutrition Log` button.
* **Mobile (`390×884`):** Compact bar with `Done` link -> `NutritionLogMobile`, 2-col mode switcher, photo or textarea input, detected dishes card (read-only list without desktop's `0.5x/1x/1.5x` buttons), log button, and 4-tab bottom bar (`Log`, `Pantry`, `Recipes`, `AI Scan`).

### 2.5 Recipe Browser (`Recipes`)
* **Desktop (`1280×3045`):**
  * **Header:** 3 nav links (`Nutrition Log`, `Ingredients Library`, `Recipes` active).
  * **Filter Panel:** Search input (`Search paneer, chilla, soya, sambar...`), quick filter pills (`All recipes`, `25g+ protein`, `Under 20 min`, `Pantry match`), and cuisine row (`All India`, `North Indian`, `South Indian`, `Gujarati & Jain`, `Maharashtrian`).
  * **Grid:** 3-column grid of 15 interactive recipe cards, each linking to `RecipeDetails`.
* **Mobile (`390×2094`):** Search input, 4 quick-filter pills, stacked horizontal thumbnail recipe cards, and 3-tab bottom bar.

### 2.6 Personalized Recipe Details (`RecipeDetails`)
* **Desktop (`1280×1310`):**
  * **Back Link:** `Back to Daily Nutrition Log`.
  * **Hero Split (6+6 cols):** 4:3 dish photo on left; right has gap badge (`Personalized for your 26g protein gap`), cuisine/time, H1 title, portion scaler (`Standard 1x`, `High-Protein Dinner 1.25x`, `Family Share 2x`), 4-col live macro bar, and `Log to Today's Dinner` button.
  * **Details Split (5+7 cols):** Left `Ingredients` card (`6 of 7 in your kitchen` with `In kitchen` / `Need` tags and scaled quantities); Right `Cooking steps` numbered 1–3.
* **Mobile (`390×1056`):** Contextual back header (`Back` + `15 min • North Indian`), 4:3 photo, gap badge + title, compact portion scaler, 4-col macros, ingredients card (5 core items), and full-width `Log to Today's Dinner` button (no bottom tab bar, no cooking steps section on mobile).

### 2.7 Food Ingredients Library (`IngredientsLibrary`)
* **Desktop (`1280×2312`):**
  * **Header + Counter:** Title + `6 in my kitchen` counter pill (`Syncs with your recipes`).
  * **Search & Category Bar:** Search input + 6 category chips (`All`, `Dals & Legumes`, `Dairy & Paneer`, `Soy & High-Protein`, `Grains & Millets`, `Nuts & Seeds`).
  * **3-Column Grid:** 24 Indian ingredient cards showing category, protein/100g, calories, C/F breakdown, and `In my kitchen` / `Add to kitchen` toggle button.
* **Mobile (`390×1798`):** App bar with `5 in kitchen` pill, search input, 4 category chips (`All`, `Dals`, `Dairy`, `Soy`), single-column compact rows with `Added` / `Add` toggle, and 3-tab bottom bar.

### 2.8 Weekly Progress & Insights (`WeeklyProgress`)
* **Desktop (`1280×1024`):**
  * **Header:** 4 nav links (`Nutrition Log`, `Ingredients Library`, `Recipes`, `Weekly Insights` active).
  * **Top Bar:** Title + `Last week` / `This week` toggle.
  * **4 KPI Cards:** `Avg daily protein`, `Goal days hit`, `Avg daily calories`, `Top protein source`.
  * **Main Split (7+5 cols):** Left `Daily protein intake (g)` 7-day vertical bar chart with Target hit (`bg-light-primary`) vs Below target (`bg-light-secondary`) legend; Right `Top Indian protein sources` progress list + `Weekly insight` card linking to `Recipes`.
* **Mobile (`390×884`):** App bar with `5/7 hit` badge, 2 KPI cards, 7-day chart (`M T W T F S S`), top 3 sources list, snack insight card, and 4-tab bottom bar (`Log`, `Pantry`, `Recipes`, `Insights`).

---

## 3. Navigation Flows & Cross-Screen Connections

```mermaid
flowchart LR
    Home["GreenBite Home"] -->|Mobile hero CTA| Goal["Goal Setup"]
    Home -->|Mobile pantry CTA| Pantry["Ingredients Library"]
    Home -->|Mobile recipe cards| Details["Recipe Details"]
    Goal -->|Save / Skip| Log["Daily Nutrition Log"]
    Goal -->|Check pantry| Pantry
    Goal -->|View recipe| Details
    Log -->|Empty dinner / Gap card| Details
    Log <-->|Top/Bottom Nav| Pantry
    Log <-->|Top/Bottom Nav| Recipes["Recipe Browser"]
    Log <-->|4-item Nav| AI["AI Thali Scanner"]
    Log <-->|4-item Nav| Weekly["Weekly Insights"]
    AI -->|Done| Log
    Recipes -->|Card click| Details
    Details -->|Back link| Log
    Weekly -->|Browse snacks| Recipes
```

### Existing Link Discrepancies Observed in Stitch HTMLs
1. **Desktop `Home.html`:** All top-nav/CTA/recipe-card links currently use same-page anchors (`#personalize`, `#pantry`, `#recipes`, `#signup`) instead of routing to `GoalSetup`, `NutritionLog`, `IngredientsLibrary`, or `Recipes` (unlike Mobile Home, which links directly to `GoalSetupMobile.html`, `IngredientsLibraryMobile.html`, and `RecipeDetailsMobile.html`).
2. **Inconsistent `Recipes` Nav Target:** On `NutritionLog`, `IngredientsLibrary`, and `RecipeDetails`, the `Recipes` nav item links to `RecipeDetails.html` (`RecipeDetailsMobile.html`), whereas on `AiMealLogger`, `Recipes`, and `WeeklyProgress`, it links to `Recipes.html` (`RecipesMobile.html`).
3. **3-Item vs 4-Item App Navigation:** `NutritionLog`, `IngredientsLibrary`, and `RecipeDetails` use a 3-item nav (`Log`, `Pantry`, `Recipes`), while `AiMealLogger` adds a 4th item (`AI Logger` / `AI Scan`) and `WeeklyProgress` adds `Weekly Insights` / `Insights`. Notice there is no single unified nav bar linking to both `AI Logger` and `Weekly Insights` simultaneously in the current Stitch export.

---

## 4. Responsive Design Requirements

| Breakpoint | Viewport Target | Layout Behavior Observed in Stitch |
| :--- | :--- | :--- |
| **Mobile** | `390px` (`< 640px` / `< md:`) | Single-column fluid stack, `16px` horizontal padding (`px-gutter-md`), `h-14` sticky top bar, sticky bottom tab bar (`h-16`, `grid-cols-3` or `grid-cols-4`), `display-lg-mobile` (`32px`) & `headline-lg-mobile` (`26px`) headings, `grid-cols-2` KPI cards, compact horizontal recipe/ingredient rows. |
| **Tablet** | `640px–1023px` (`sm:` / `md:`) | `24px` container padding (`md:px-page-margin`), 2-column KPI & recipe grids (`sm:grid-cols-2`, `md:grid-cols-2`), desktop top `nav` (`md:flex`) replaces mobile bottom bar, user goal pill appears (`sm:flex`), 4-col summary grids (`sm:grid-cols-4`). |
| **Desktop** | `1024px–1280px+` (`lg:`) | `1200px` max-width centered container, 12-column asymmetric splits (`6+6`, `4+8`, `5+7`, `7+5`), `lg:grid-cols-4` KPIs, `lg:grid-cols-3` recipe & ingredient grids, `display-lg` (`56px`) hero headline, `py-16`/`md:py-20` section breathing room. |

---

## 5. Assets & Missing / Unaccessible Items Report

1. **Per-Screen PNG Screenshots:** All 16 screen objects returned empty `screenshot: {}` metadata from Stitch MCP; however, complete HTML (`text/html`) was retrieved for all 16 screens, and the project-level `thumbnailScreenshot` (`512×512` JPEG) is accessible.
2. **Design System Component Sticker Sheets:** `Poshan Design System` `designMd` references `@components/button.html`, `@components/card.html`, `@components/chip.html`, and `@components/input-field.html` (`isGeneratingComponents: true`). These sticker sheet files are not exposed via Stitch MCP `download_file`, though the component variants and `data-component-id` classes are directly embedded in the screen HTML files.
3. **Recipe Browser Relative Image Paths:** Both `Recipe Browser` (Desktop `node_9105229876161717293`) and `Recipe Browser (Mobile)` (`node_16901031349345804658`) reference 4 relative paths that are not bundled as downloadable files in Stitch:
   * `../../images/hero_thali.jpg`
   * `../../images/recipe_paneer_bhurji.jpg`
   * `../../images/recipe_moong_chilla.jpg`
   * `../../images/recipe_soya_bowl.jpg`
   * **Available Equivalent URLs:** Those exact 4 images **are** present as hosted `lh3.googleusercontent.com/aida/...` URLs in `Poshan Home` (`node_8394615458398016224`), `AI Thali Scanner`, and `Personalized Recipe Details`.
4. **Workspace State:** `c:\Users\Aditi1246\greenbite` is currently empty (no `package.json`, source code, or local image assets exist yet).
