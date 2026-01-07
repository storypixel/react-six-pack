# Story PRP: Contrast Checker (PalettePop)

## Overview

| Attribute | Value |
|-----------|-------|
| **Type** | New Feature (Greenfield App) |
| **Complexity** | Low-Medium |
| **Estimated Tasks** | 8 |

## Description

PalettePop is a tool for designers to check color accessibility (WCAG). Users input foreground and background colors (Hex) and see the contrast ratio in real-time, along with "Pass/Fail" badges for AA and AAA standards. It includes a "Random" feature to generate harmonious accessible pairs.

## Acceptance Criteria

- [ ] User can input Hex codes for Foreground and Background
- [ ] Live preview of text validity on background
- [ ] Real-time Contrast Ratio display (e.g., 4.5:1)
- [ ] Pass/Fail Badges for WCAG AA (Small/Large text) and AAA (Small/Large text)
- [ ] "Randomize" button that ensures at least AA contrast
- [ ] "Kevin Boyle" aesthetic (Clean, large typography, smooth transitions)
- [ ] "Swap" button to invert colors

## Technical Context

### Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + shadcn/ui
- **Logic**: `tinycolor2` or pure math for contrast calculations

### Key logic
Contrast Ratio formula: $(L1 + 0.05) / (L2 + 0.05)$
- L1 is luminance of lighter color
- L2 is luminance of darker color

### Project Structure
```
apps/contrast-checker/
├── src/
│   ├── components/
│   │   ├── color-input.tsx      # Hex input with color picker trigger
│   │   ├── contrast-badge.tsx   # "AA Pass" badge
│   │   ├── preview-card.tsx     # Large visual preview
│   │   └── random-button.tsx    # Generator
│   └── lib/
│       └── color-utils.ts       # Luminance and ratio logic
```

---

## Implementation Tasks

### Task 1: CREATE Next.js App Scaffold
**Action**: Initialize `contrast-checker`.
**Details**:
```bash
cd apps/contrast-checker
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias
```

### Task 2: ADD shadcn/ui & Icons
**Action**: Install primitives.
**Components**: `input`, `button`, `badge`, `card`, `popover` (for color picker potentially).
**Dependencies**: `lucide-react`, `tinycolor2` (and types).

### Task 3: UPDATE Theme
**Action**: "Kevin Boyle" dark theme.
**Accent**: Let's go **Electric Blue** or **Violet** for this one (PalettePop -> Creative).

### Task 4: CREATE Color Utilities
**Action**: Implement `getContrastRatio`, `isAccessible`, `generateRandomPair`.
**File**: `src/lib/color-utils.ts`

### Task 5: CREATE ColorInput Component
**Action**: Styled Hex input that validates 6-char hex codes.
**Feature**: Real-time validation (red border if invalid hex).

### Task 6: CREATE Preview Component
**Action**: Split screen or Card view showing the colors interacting.
**Details**: Show "Small Text" and "Large Text" examples.

### Task 7: CREATE Score Board
**Action**: Component displaying the big number "4.51" and the Pass/Fail badges.

### Task 8: ASSEMBLE Page
**Action**: Combine inputs, preview, and score board.
**Layout**:
- Top: Inputs (FG | Swap | BG)
- Middle: Big Score & Badges
- Bottom: Result Preview

---

## Final Validation
- [ ] Build passes
- [ ] Math is accurate (compare vs WebAIM)
- [ ] Random generator always produces valid colors
