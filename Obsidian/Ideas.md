# App Ideas

These 6 apps are designed to be "interview style" or simple yet polished applications to showcase modern React best practices.

## Coffee / Espresso (2 Apps)

### 1. BrewDial (Espresso Ratio Calculator)
**Concept**: A sleek, tactile app for dialing in espresso recipes.
**Core Features**:
-   **Input**: Dry dose (in grams) and desired ratio (e.g., 1:2, 1:2.5).
-   **Output**: Target liquid yield (in grams).
-   **Interactive Element**: A circular "dial" or slider to adjust the ratio dynamically, updating the yield in real-time.
-   **Timer**: A simple shot timer that starts on tap.
**Tech Focus**: `useState` for controlled inputs, custom slider component, simple math logic.
**Aesthetic**: Dark mode, copper/brown accents, mono-spaced numbers.

### 2. ShotLog (Simple Extraction Logger)
**Concept**: A history log for espresso shots to track taste over time.
**Core Features**:
-   **Form**: Grind setting (number), Dose (g), Yield (g), Time (s).
-   **Rating**: 1-5 coffee bean icons.
-   **List**: Scrollable history of past shots.
**Tech Focus**: `useReducer` or context for list management, form handling, local storage persistence.
**Aesthetic**: Minimalist list, card-based layout, "Ascent" style typography.

## Ascent Design (2 Apps)

### 3. TypeScale (Visual Typography Tester)
**Concept**: A tool to visualize and scale typography hierarchies.
**Core Features**:
-   **Controls**: Base size (px) and Scale ratio (Major Third, Perfect Fourth, etc.).
-   **Preview**: Live preview of H1-H6 and Body text scaling against each other.
-   **Export**: Copy CSS variables for the scale.
**Tech Focus**: Dynamic style injection, derived state, polished UI controls.
**Aesthetic**: Brutalist or Swiss design, black and white, high contrast.

### 4. PalettePop (Color Contrast Checker)
**Concept**: A quick way to check if two colors are accessible.
**Core Features**:
-   **Input**: Foreground and Background hex codes.
-   **Visual**: Large split-screen preview of the colors.
-   **Status**: specific "Pass/Fail" badges for WCAG AA/AAA.
-   **Randomize**: Button to generate harmonious random pairs.
**Tech Focus**: Color manipulation libraries (or custom math), accessibility logic, clipboard interactions.
**Aesthetic**: Soft shadows, rounded corners, large interactive color areas.

## Fitness & Nutrition (2 Apps)

### 5. PlateMath (Barbell Loader)
**Concept**: A visual calculator for loading a barbell.
**Core Features**:
-   **Input**: Target weight (e.g., 225 lbs).
-   **Visual**: A dynamic SVG/CSS representation of a barbell sleeve getting loaded with plates (45, 35, 25, etc.).
-   **Inventory**: Toggle available plates.
**Tech Focus**: Array manipulation algorithms (greedy approach for plates), SVG manipulation or complex CSS composition.
**Aesthetic**: Clean vector graphics, metallic gradients, realistic plate colors.

### 6. MacroMini (Quick Meal Estimator)
**Concept**: A dead-simple macro estimator without searching a database.
**Core Features**:
-   **Input**: Sliders for Protein, Carbs, Fat.
-   **Output**: Real-time calorie calculation (4/4/9 rule) and a donut chart visualization.
-   **Save**: "Add to daily total" button.
**Tech Focus**: Real-time calculation, canvas or SVG charting, numeric state sync.
**Aesthetic**: Neumorphic or "Soft UI", pastel colors for macros (Red=Carbs, Blue=Protein, Yellow=Fat).
