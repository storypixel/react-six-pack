# Story PRP: Macro Calculator (Quick Macro Estimator)

## Overview

| Attribute | Value |
|-----------|-------|
| **Type** | New Feature (Greenfield App) |
| **Complexity** | Low-Medium |
| **Estimated Tasks** | 9 |

## Description

Macro Calculator is a dead-simple macro estimator without database lookups. Users adjust sliders for protein, carbs, and fat. Calories calculate in real-time using the 4/4/9 rule. A donut chart visualizes the macro breakdown. Users can add entries to a daily running total.

## Acceptance Criteria

- [ ] Sliders for Protein (0-100g), Carbs (0-200g), Fat (0-100g)
- [ ] Real-time calorie calculation: (P×4) + (C×4) + (F×9)
- [ ] Donut/pie chart shows macro percentage breakdown
- [ ] "Add to Daily Total" button accumulates entries
- [ ] Daily total displays running sum
- [ ] Reset daily total button
- [ ] Neumorphic/Soft UI aesthetic with pastel macro colors

## Technical Context

### Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui
- **State**: Zustand with persist (for daily totals)
- **Chart**: SVG donut chart (no external library)

### Macro Colors (Standard)
- Protein: Blue (#3b82f6)
- Carbs: Amber (#f59e0b)
- Fat: Rose (#f43f5e)

### Calorie Math
```typescript
const CALORIES_PER_GRAM = {
  protein: 4,
  carbs: 4,
  fat: 9,
}

function calculateCalories(protein: number, carbs: number, fat: number) {
  return protein * 4 + carbs * 4 + fat * 9
}
```

### Project Structure
```
apps/macro-calculator/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/
│   │   ├── macro-slider.tsx      # Individual macro slider
│   │   ├── calorie-display.tsx   # Calculated calories
│   │   ├── donut-chart.tsx       # SVG pie visualization
│   │   └── daily-total.tsx       # Running total display
│   ├── stores/
│   │   └── macro-store.ts        # Zustand for daily totals
│   └── lib/
│       ├── utils.ts
│       └── macros.ts             # Macro constants and calc
├── package.json
├── next.config.ts
└── tailwind.config.ts
```

---

## Implementation Tasks

### Task 1: CREATE Next.js App Scaffold

**Action**: Initialize the macro-calculator Next.js application.

**Files**:
- `apps/macro-calculator/package.json`
- `apps/macro-calculator/next.config.ts`
- `apps/macro-calculator/tsconfig.json`
- `apps/macro-calculator/tailwind.config.ts`
- `apps/macro-calculator/src/app/layout.tsx`
- `apps/macro-calculator/src/app/page.tsx`
- `apps/macro-calculator/src/app/globals.css`

**Implementation Details**:
```bash
cd apps
npx create-next-app@latest macro-calculator --typescript --tailwind --eslint --app --src-dir --no-import-alias
```

**Validation**:
```bash
cd apps/macro-calculator && npm run dev
```

---

### Task 2: ADD Dependencies and shadcn/ui

**Action**: Install Zustand and initialize shadcn.

**Files**:
- `apps/macro-calculator/package.json`
- `apps/macro-calculator/components.json`
- `apps/macro-calculator/src/lib/utils.ts`
- `apps/macro-calculator/src/components/ui/slider.tsx`
- `apps/macro-calculator/src/components/ui/button.tsx`

**Implementation Details**:
```bash
cd apps/macro-calculator
npm install zustand
npx shadcn@latest init
# Select: New York style, Slate base, CSS variables: yes
npx shadcn@latest add slider button
```

**Validation**:
```bash
grep -q "zustand" apps/macro-calculator/package.json && echo "PASS"
```

---

### Task 3: UPDATE Theme for Soft/Neumorphic Aesthetic

**Action**: Configure soft UI with pastel macro colors.

**Files**:
- `apps/macro-calculator/src/app/globals.css`

**Implementation Details**:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: 210 20% 98%;
  --foreground: 210 10% 20%;
  --card: 210 20% 96%;
  --muted: 210 15% 90%;
  --muted-foreground: 210 10% 45%;

  /* Macro colors */
  --protein: 217 91% 60%;    /* Blue */
  --carbs: 38 92% 50%;       /* Amber */
  --fat: 350 89% 60%;        /* Rose */
}

.neumorphic {
  box-shadow:
    8px 8px 16px hsl(210 20% 88%),
    -8px -8px 16px hsl(0 0% 100%);
}

.neumorphic-inset {
  box-shadow:
    inset 4px 4px 8px hsl(210 20% 88%),
    inset -4px -4px 8px hsl(0 0% 100%);
}
```

**Validation**:
```bash
npm run dev
# Page should have soft gray background with subtle shadows
```

---

### Task 4: CREATE Macro Constants and Calculator

**Action**: Define macro constants and calculation utilities.

**Files**:
- `apps/macro-calculator/src/lib/macros.ts`

**Implementation Details**:
```typescript
export interface MacroEntry {
  protein: number
  carbs: number
  fat: number
}

export const CALORIES_PER_GRAM = {
  protein: 4,
  carbs: 4,
  fat: 9,
} as const

export const MACRO_COLORS = {
  protein: "#3b82f6", // Blue
  carbs: "#f59e0b",   // Amber
  fat: "#f43f5e",     // Rose
} as const

export function calculateCalories(entry: MacroEntry): number {
  return (
    entry.protein * CALORIES_PER_GRAM.protein +
    entry.carbs * CALORIES_PER_GRAM.carbs +
    entry.fat * CALORIES_PER_GRAM.fat
  )
}

export function calculatePercentages(entry: MacroEntry): {
  protein: number
  carbs: number
  fat: number
} {
  const total = entry.protein + entry.carbs + entry.fat
  if (total === 0) return { protein: 33, carbs: 34, fat: 33 }

  return {
    protein: Math.round((entry.protein / total) * 100),
    carbs: Math.round((entry.carbs / total) * 100),
    fat: Math.round((entry.fat / total) * 100),
  }
}
```

**Validation**:
```bash
npm run build
# Test: calculateCalories({ protein: 30, carbs: 40, fat: 10 }) = 30*4 + 40*4 + 10*9 = 370
```

---

### Task 5: CREATE Macro Store with Persist

**Action**: Build Zustand store for daily totals.

**Files**:
- `apps/macro-calculator/src/stores/macro-store.ts`

**Implementation Details**:
```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { MacroEntry } from '@/lib/macros'

interface MacroStore {
  dailyTotal: MacroEntry
  addEntry: (entry: MacroEntry) => void
  resetDaily: () => void
}

const EMPTY_ENTRY: MacroEntry = { protein: 0, carbs: 0, fat: 0 }

export const useMacroStore = create<MacroStore>()(
  persist(
    (set) => ({
      dailyTotal: EMPTY_ENTRY,

      addEntry: (entry) =>
        set((state) => ({
          dailyTotal: {
            protein: state.dailyTotal.protein + entry.protein,
            carbs: state.dailyTotal.carbs + entry.carbs,
            fat: state.dailyTotal.fat + entry.fat,
          },
        })),

      resetDaily: () => set({ dailyTotal: EMPTY_ENTRY }),
    }),
    { name: 'macro-calculator-daily' }
  )
)
```

**Validation**:
```bash
npm run build
# Manual: Add entries, refresh page, totals persist
```

---

### Task 6: CREATE MacroSlider Component

**Action**: Build individual macro slider with color coding.

**Files**:
- `apps/macro-calculator/src/components/macro-slider.tsx`

**Implementation Details**:
```tsx
"use client"

import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

interface MacroSliderProps {
  label: string
  value: number
  onChange: (value: number) => void
  max: number
  color: string
  unit?: string
}

export function MacroSlider({
  label,
  value,
  onChange,
  max,
  color,
  unit = "g",
}: MacroSliderProps) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: color }}
          />
          <span className="font-medium">{label}</span>
        </div>
        <span className="font-mono text-lg">
          {value}
          <span className="text-muted-foreground text-sm">{unit}</span>
        </span>
      </div>
      <Slider
        value={[value]}
        onValueChange={([v]) => onChange(v)}
        max={max}
        step={1}
        className={cn("[&_[role=slider]]:border-2")}
        style={
          {
            "--slider-color": color,
          } as React.CSSProperties
        }
      />
    </div>
  )
}
```

**Validation**:
```bash
npm run build
```

---

### Task 7: CREATE DonutChart Component

**Action**: Build SVG donut chart for macro visualization.

**Files**:
- `apps/macro-calculator/src/components/donut-chart.tsx`

**Implementation Details**:
```tsx
import { MACRO_COLORS, calculatePercentages, type MacroEntry } from "@/lib/macros"

interface DonutChartProps {
  entry: MacroEntry
  size?: number
}

export function DonutChart({ entry, size = 200 }: DonutChartProps) {
  const percentages = calculatePercentages(entry)
  const radius = 80
  const strokeWidth = 30
  const circumference = 2 * Math.PI * radius

  // Calculate stroke dasharray for each segment
  const proteinLength = (percentages.protein / 100) * circumference
  const carbsLength = (percentages.carbs / 100) * circumference
  const fatLength = (percentages.fat / 100) * circumference

  // Calculate rotation offsets
  const proteinOffset = 0
  const carbsOffset = proteinLength
  const fatOffset = proteinLength + carbsLength

  return (
    <svg width={size} height={size} viewBox="0 0 200 200">
      {/* Background circle */}
      <circle
        cx="100"
        cy="100"
        r={radius}
        fill="none"
        stroke="hsl(210 15% 90%)"
        strokeWidth={strokeWidth}
      />

      {/* Fat segment */}
      <circle
        cx="100"
        cy="100"
        r={radius}
        fill="none"
        stroke={MACRO_COLORS.fat}
        strokeWidth={strokeWidth}
        strokeDasharray={`${fatLength} ${circumference}`}
        strokeDashoffset={-fatOffset}
        transform="rotate(-90 100 100)"
        strokeLinecap="round"
      />

      {/* Carbs segment */}
      <circle
        cx="100"
        cy="100"
        r={radius}
        fill="none"
        stroke={MACRO_COLORS.carbs}
        strokeWidth={strokeWidth}
        strokeDasharray={`${carbsLength} ${circumference}`}
        strokeDashoffset={-carbsOffset}
        transform="rotate(-90 100 100)"
        strokeLinecap="round"
      />

      {/* Protein segment */}
      <circle
        cx="100"
        cy="100"
        r={radius}
        fill="none"
        stroke={MACRO_COLORS.protein}
        strokeWidth={strokeWidth}
        strokeDasharray={`${proteinLength} ${circumference}`}
        strokeDashoffset={-proteinOffset}
        transform="rotate(-90 100 100)"
        strokeLinecap="round"
      />
    </svg>
  )
}
```

**Validation**:
```bash
npm run build
# Manual: Chart segments match macro percentages
```

---

### Task 8: CREATE DailyTotal Component

**Action**: Build daily total display with reset button.

**Files**:
- `apps/macro-calculator/src/components/daily-total.tsx`

**Implementation Details**:
```tsx
"use client"

import { Button } from "@/components/ui/button"
import { useMacroStore } from "@/stores/macro-store"
import { calculateCalories, MACRO_COLORS } from "@/lib/macros"

export function DailyTotal() {
  const { dailyTotal, resetDaily } = useMacroStore()
  const totalCalories = calculateCalories(dailyTotal)

  const stats = [
    { label: "Protein", value: dailyTotal.protein, color: MACRO_COLORS.protein },
    { label: "Carbs", value: dailyTotal.carbs, color: MACRO_COLORS.carbs },
    { label: "Fat", value: dailyTotal.fat, color: MACRO_COLORS.fat },
  ]

  return (
    <div className="p-4 rounded-xl neumorphic-inset space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">Daily Total</h3>
        <Button variant="ghost" size="sm" onClick={resetDaily}>
          Reset
        </Button>
      </div>

      <div className="text-center">
        <span className="text-3xl font-bold">{totalCalories}</span>
        <span className="text-muted-foreground ml-1">kcal</span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        {stats.map((stat) => (
          <div key={stat.label}>
            <div
              className="text-lg font-mono"
              style={{ color: stat.color }}
            >
              {stat.value}g
            </div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
```

**Validation**:
```bash
npm run build
# Manual: Total updates on add, resets on button click
```

---

### Task 9: UPDATE Main Page with Complete UI

**Action**: Compose all components into the main page.

**Files**:
- `apps/macro-calculator/src/app/page.tsx`

**Implementation Details**:
```tsx
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MacroSlider } from "@/components/macro-slider"
import { DonutChart } from "@/components/donut-chart"
import { DailyTotal } from "@/components/daily-total"
import { useMacroStore } from "@/stores/macro-store"
import {
  calculateCalories,
  MACRO_COLORS,
  type MacroEntry,
} from "@/lib/macros"

export default function Home() {
  const [protein, setProtein] = useState(25)
  const [carbs, setCarbs] = useState(50)
  const [fat, setFat] = useState(15)
  const addEntry = useMacroStore((s) => s.addEntry)

  const currentEntry: MacroEntry = { protein, carbs, fat }
  const calories = calculateCalories(currentEntry)

  const handleAdd = () => {
    addEntry(currentEntry)
    // Optional: Reset sliders after adding
  }

  return (
    <main className="min-h-screen p-6 max-w-md mx-auto bg-[hsl(210,20%,98%)]">
      <header className="mb-8 text-center">
        <h1 className="text-2xl font-bold">Macro Calculator</h1>
        <p className="text-muted-foreground text-sm">
          Quick macro estimator
        </p>
      </header>

      <div className="space-y-8">
        {/* Current entry card */}
        <div className="p-6 rounded-2xl neumorphic space-y-6">
          <div className="flex items-center justify-center gap-4">
            <DonutChart entry={currentEntry} size={120} />
            <div className="text-center">
              <div className="text-4xl font-bold">{calories}</div>
              <div className="text-muted-foreground">kcal</div>
            </div>
          </div>

          <div className="space-y-4">
            <MacroSlider
              label="Protein"
              value={protein}
              onChange={setProtein}
              max={100}
              color={MACRO_COLORS.protein}
            />
            <MacroSlider
              label="Carbs"
              value={carbs}
              onChange={setCarbs}
              max={200}
              color={MACRO_COLORS.carbs}
            />
            <MacroSlider
              label="Fat"
              value={fat}
              onChange={setFat}
              max={100}
              color={MACRO_COLORS.fat}
            />
          </div>

          <Button onClick={handleAdd} className="w-full">
            Add to Daily Total
          </Button>
        </div>

        {/* Daily total */}
        <DailyTotal />
      </div>
    </main>
  )
}
```

**Validation**:
```bash
cd apps/macro-calculator && npm run build && npm run start
# Full flow: Adjust sliders → calories update → add to total → total accumulates → reset works
```

---

## Final Validation Checklist

```bash
# From apps/macro-calculator directory:

# 1. Build passes
npm run build

# 2. Lint passes
npm run lint

# 3. TypeScript strict mode
grep -q '"strict": true' tsconfig.json && echo "PASS"

# 4. Calorie math correct
# 30g protein + 40g carbs + 10g fat = 120 + 160 + 90 = 370 kcal

# 5. Daily total persists
# Manual: Add entry, refresh, verify total persists
```

## Success Criteria

- [ ] All 9 tasks completed with passing validations
- [ ] Sliders update chart and calories in real-time
- [ ] Donut chart shows accurate percentages
- [ ] Daily total accumulates correctly
- [ ] Reset clears daily total
- [ ] Neumorphic aesthetic with pastel colors

---

## Notes for Implementation Agent

1. **SVG donut math**: Use strokeDasharray and strokeDashoffset for segments.
2. **Percentage rounding**: May sum to 99 or 101 - acceptable.
3. **Zustand hydration**: Store hydrates on client load.
4. **Slider styling**: May need custom CSS for track colors.
