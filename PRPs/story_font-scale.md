# Story PRP: Font Scale (Typography Visualizer)

## Overview

| Attribute | Value |
|-----------|-------|
| **Type** | New Feature (Greenfield App) |
| **Complexity** | Low |
| **Estimated Tasks** | 8 |

## Description

Font Scale is a tool for designers and developers to visualize typographic modular scales. Users set a base pixel size and choose a mathematical ratio (e.g., Major Third, Golden Ratio). The app generates a live preview of the hierarchy (H1–H6, Body) and allows one-click export of the generated CSS variables.

## Acceptance Criteria

- [ ] User can adjustable base font size (12px - 24px)
- [ ] User can select standard ratios (Minor Second 1.067 to Golden Ratio 1.618)
- [ ] Live preview of text hierarchy (H1 - H6, Body, Caption)
- [ ] "Copy CSS" button generating standard `--step-X` variables
- [ ] Visual indicator of the exact pixel values next to each heading
- [ ] "Kevin Boyle" aesthetic (Dark mode, premium feel, smooth transitions)

## Technical Context

### Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + shadcn/ui
-   **State**: `useState` (Derived state for scale calculations)
- **Icons**: Lucide React

### Key Concepts
- **Modular Scale Formula**: $Size_n = Base \times Ratio^n$
- **Derived State**: No need to store every heading size; calculate on the fly based on base & ratio.

### Project Structure
```
apps/font-scale/
├── src/
│   ├── components/
│   │   ├── controls/
│   │   │   ├── base-size-slider.tsx
│   │   │   └── scale-selector.tsx
│   │   ├── preview/
│   │   │   ├── type-specimen.tsx   # Single row (e.g. H1)
│   │   │   └── scale-preview.tsx   # List of all specimens
│   │   └── actions/
│   │       └── copy-css-button.tsx
│   └── lib/
│       └── scales.ts               # Ratio constants (1.25, 1.618, etc.)
```

---

## Implementation Tasks

### Task 1: CREATE Next.js App Scaffold
**Action**: Initialize `font-scale` app.
**Details**: Same patterns as Espresso Calculator.
```bash
cd apps/font-scale
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias
```

### Task 2: ADD shadcn/ui & Icons
**Action**: Install UI primitives.
**Components**: `slider`, `select`, `button`, `card`, `toast` (for copy feedback).
**Details**:
```bash
npx shadcn@latest init
npx shadcn@latest add slider select button card toast
npm install lucide-react
```

### Task 3: UPDATE Theme
**Action**: Apply the "Kevin Boyle" dark theme.
**Details**: Copy `globals.css` logic from `espresso-calculator`, maybe tweak accent color to a "Typography Blue" or "Swiss Red". Let's go with **Swiss Red** (`#ff3333` style) or **International Orange** to contrast the Copper.

### Task 4: CREATE Scale Utilities
**Action**: Define the ratio constants and calculation logic.
**File**: `src/lib/scales.ts`
```typescript
export const RATIOS = [
  { name: "Minor Second", value: 1.067 },
  { name: "Major Third", value: 1.250 },
  { name: "Perfect Fourth", value: 1.333 },
  { name: "Perfect Fifth", value: 1.500 },
  { name: "Golden Ratio", value: 1.618 },
]
```

### Task 5: CREATE Controls Components
**Action**: Build `BaseSizeSlider` and `ScaleSelector`.
**Details**:
- `BaseSizeSlider`: Range 12-32.
- `ScaleSelector`: Shadcn Select with the RATIOS.

### Task 6: CREATE Preview Components
**Action**: Build `TypeSpecimen` row to display the text.
**Details**:
- Input: `level` (p, h6, ... h1), `size` (calculated).
- Render: The tag itself styled with inline `fontSize`, plus a label showing "32.44px".

### Task 7: CREATE CSS Export
**Action**: Build button to generate and copy CSS.
**Logic**:
```css
:root {
  --step-0: 16px;
  --step-1: 20px;
  ...
}
```

### Task 8: ASSEMBLE Layout
**Action**: Put it all together in `page.tsx`.
**Layout**:
- sticky sidebar or top bar for controls.
- main scrollable area for preview.

---

## Final Validation
- [ ] Build passes
- [ ] CSS Export works
- [ ] Ratios calculate correctly
