# Story PRP: Espresso Calculator (Espresso Ratio Calculator)

## Overview

| Attribute | Value |
|-----------|-------|
| **Type** | New Feature (Greenfield App) |
| **Complexity** | Low |
| **Estimated Tasks** | 8 |

## Description

Espresso Calculator is a sleek, tactile calculator for dialing in espresso recipes. Users input their dry dose and select a brew ratio via an interactive slider, seeing their target yield update in real-time. A built-in shot timer helps track extraction time.

## Acceptance Criteria

- [ ] User can enter dry dose (grams) via numeric input
- [ ] User can adjust ratio (1:1.5 to 1:3) via slider
- [ ] Yield displays in real-time as dose × ratio
- [ ] Shot timer starts/stops on tap
- [ ] Dark mode with copper/brown accent theme
- [ ] Monospace font for all numbers
- [ ] Mobile-responsive layout

## Technical Context

### Stack (Simplified for Client-Only App)
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui
- **State**: React `useState` (no external state management needed)

### Why No Database/Server State?
This app performs pure client-side calculations. Adding Drizzle/TanStack Query would be over-engineering. Keep it simple.

### Project Structure
```
apps/espresso-calculator/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with ThemeProvider
│   │   ├── page.tsx           # Main calculator UI
│   │   └── globals.css        # Tailwind base + copper theme vars
│   ├── components/
│   │   ├── ui/                # shadcn components (slider, input, button)
│   │   ├── dose-input.tsx     # Controlled numeric input
│   │   ├── ratio-slider.tsx   # Ratio selection with labels
│   │   ├── yield-display.tsx  # Large calculated output
│   │   └── shot-timer.tsx     # Timer with start/stop/reset
│   ├── hooks/
│   │   └── use-timer.ts       # Timer state and interval logic
│   └── lib/
│       └── utils.ts           # cn() helper for Tailwind
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── components.json            # shadcn configuration
```

### Key Patterns

**Controlled Inputs**:
```tsx
const [dose, setDose] = useState(18) // grams
const [ratio, setRatio] = useState(2) // 1:2 ratio
const yield_ = dose * ratio // derived, not stored
```

**Custom Timer Hook**:
```tsx
function useTimer() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  // ... start, stop, reset logic
  return { seconds, isRunning, toggle, reset }
}
```

**Copper Theme CSS Variables**:
```css
:root {
  --copper: oklch(0.65 0.12 55);
  --copper-light: oklch(0.75 0.10 55);
}
.dark {
  --background: oklch(0.12 0.02 55);
  --foreground: oklch(0.95 0.01 55);
}
```

---

## Implementation Tasks

### Task 1: CREATE Next.js App Scaffold

**Action**: Initialize the espresso-calculator Next.js application with TypeScript and Tailwind.

**Files**:
- `apps/espresso-calculator/package.json`
- `apps/espresso-calculator/next.config.ts`
- `apps/espresso-calculator/tsconfig.json`
- `apps/espresso-calculator/tailwind.config.ts`
- `apps/espresso-calculator/postcss.config.mjs`
- `apps/espresso-calculator/src/app/layout.tsx`
- `apps/espresso-calculator/src/app/page.tsx`
- `apps/espresso-calculator/src/app/globals.css`

**Implementation Details**:
```bash
cd apps/espresso-calculator
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias
```

**Validation**:
```bash
cd apps/espresso-calculator && npm run dev
# Visit http://localhost:3000 - should see Next.js default page
```

---

### Task 2: ADD shadcn/ui Configuration

**Action**: Initialize shadcn/ui and install required components (slider, input, button).

**Files**:
- `apps/espresso-calculator/components.json`
- `apps/espresso-calculator/src/lib/utils.ts`
- `apps/espresso-calculator/src/components/ui/slider.tsx`
- `apps/espresso-calculator/src/components/ui/input.tsx`
- `apps/espresso-calculator/src/components/ui/button.tsx`

**Implementation Details**:
```bash
cd apps/espresso-calculator
npx shadcn@latest init
# Select: New York style, Zinc base color, CSS variables: yes
npx shadcn@latest add slider input button
```

**Validation**:
```bash
ls apps/espresso-calculator/src/components/ui/
# Should list: slider.tsx, input.tsx, button.tsx
```

---

### Task 3: UPDATE Theme with Copper Aesthetic

**Action**: Customize globals.css with copper/brown accent colors and dark mode as default.

**Files**:
- `apps/espresso-calculator/src/app/globals.css`
- `apps/espresso-calculator/src/app/layout.tsx`

**Implementation Details**:

`globals.css` additions:
```css
:root {
  --copper: 30 60% 50%;
  --copper-foreground: 30 10% 98%;
}
.dark {
  --background: 30 10% 8%;
  --foreground: 30 5% 95%;
  --primary: 30 60% 50%;
  --primary-foreground: 30 10% 98%;
  --accent: 30 40% 20%;
  --accent-foreground: 30 60% 70%;
}
```

`layout.tsx`: Add `className="dark"` to html element for dark mode default.

**Validation**:
```bash
cd apps/espresso-calculator && npm run dev
# Page should have dark background with warm copper tones
```

---

### Task 4: CREATE DoseInput Component

**Action**: Build controlled numeric input for espresso dose (grams).

**Files**:
- `apps/espresso-calculator/src/components/dose-input.tsx`

**Implementation Details**:
```tsx
"use client"

import { Input } from "@/components/ui/input"

interface DoseInputProps {
  value: number
  onChange: (value: number) => void
}

export function DoseInput({ value, onChange }: DoseInputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-muted-foreground">Dose (g)</label>
      <Input
        type="number"
        min={10}
        max={25}
        step={0.1}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className="font-mono text-2xl text-center"
      />
    </div>
  )
}
```

**Validation**:
```bash
# Import and render in page.tsx, verify input accepts numbers
npm run build # No TypeScript errors
```

---

### Task 5: CREATE RatioSlider Component

**Action**: Build slider component for brew ratio selection (1:1.5 to 1:3).

**Files**:
- `apps/espresso-calculator/src/components/ratio-slider.tsx`

**Implementation Details**:
```tsx
"use client"

import { Slider } from "@/components/ui/slider"

interface RatioSliderProps {
  value: number
  onChange: (value: number) => void
}

export function RatioSlider({ value, onChange }: RatioSliderProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <label className="text-sm text-muted-foreground">Ratio</label>
        <span className="font-mono text-xl">1:{value.toFixed(1)}</span>
      </div>
      <Slider
        value={[value]}
        onValueChange={([v]) => onChange(v)}
        min={1.5}
        max={3}
        step={0.1}
        className="[&_[role=slider]]:bg-primary"
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Ristretto</span>
        <span>Lungo</span>
      </div>
    </div>
  )
}
```

**Validation**:
```bash
npm run build # No TypeScript errors
# Manual: Slider updates ratio display in real-time
```

---

### Task 6: CREATE YieldDisplay Component

**Action**: Build large display component showing calculated yield.

**Files**:
- `apps/espresso-calculator/src/components/yield-display.tsx`

**Implementation Details**:
```tsx
interface YieldDisplayProps {
  dose: number
  ratio: number
}

export function YieldDisplay({ dose, ratio }: YieldDisplayProps) {
  const yield_ = dose * ratio

  return (
    <div className="flex flex-col items-center gap-2 py-8">
      <span className="text-sm text-muted-foreground uppercase tracking-wide">
        Target Yield
      </span>
      <span className="font-mono text-6xl font-bold text-primary">
        {yield_.toFixed(1)}
      </span>
      <span className="text-lg text-muted-foreground">grams</span>
    </div>
  )
}
```

**Validation**:
```bash
npm run build # No TypeScript errors
# Manual: Display updates when dose or ratio changes
```

---

### Task 7: CREATE useTimer Hook and ShotTimer Component

**Action**: Build custom timer hook and timer UI component.

**Files**:
- `apps/espresso-calculator/src/hooks/use-timer.ts`
- `apps/espresso-calculator/src/components/shot-timer.tsx`

**Implementation Details**:

`use-timer.ts`:
```tsx
"use client"

import { useState, useRef, useCallback } from "react"

export function useTimer() {
  const [milliseconds, setMilliseconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const start = useCallback(() => {
    if (intervalRef.current) return
    setIsRunning(true)
    intervalRef.current = setInterval(() => {
      setMilliseconds((ms) => ms + 100)
    }, 100)
  }, [])

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setIsRunning(false)
  }, [])

  const reset = useCallback(() => {
    stop()
    setMilliseconds(0)
  }, [stop])

  const toggle = useCallback(() => {
    isRunning ? stop() : start()
  }, [isRunning, start, stop])

  return {
    seconds: milliseconds / 1000,
    isRunning,
    toggle,
    reset,
  }
}
```

`shot-timer.tsx`:
```tsx
"use client"

import { useTimer } from "@/hooks/use-timer"
import { Button } from "@/components/ui/button"

export function ShotTimer() {
  const { seconds, isRunning, toggle, reset } = useTimer()

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={toggle}
        className="font-mono text-5xl tabular-nums cursor-pointer hover:text-primary transition-colors"
      >
        {seconds.toFixed(1)}s
      </button>
      <div className="flex gap-2">
        <Button
          variant={isRunning ? "destructive" : "default"}
          onClick={toggle}
        >
          {isRunning ? "Stop" : "Start"}
        </Button>
        <Button variant="outline" onClick={reset}>
          Reset
        </Button>
      </div>
    </div>
  )
}
```

**Validation**:
```bash
npm run build # No TypeScript errors
# Manual: Timer starts/stops/resets correctly
```

---

### Task 8: UPDATE Main Page with Complete UI

**Action**: Compose all components into the main page with proper layout.

**Files**:
- `apps/espresso-calculator/src/app/page.tsx`

**Implementation Details**:
```tsx
"use client"

import { useState } from "react"
import { DoseInput } from "@/components/dose-input"
import { RatioSlider } from "@/components/ratio-slider"
import { YieldDisplay } from "@/components/yield-display"
import { ShotTimer } from "@/components/shot-timer"

export default function Home() {
  const [dose, setDose] = useState(18)
  const [ratio, setRatio] = useState(2)

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 gap-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold tracking-tight">Espresso Calculator</h1>

      <div className="w-full space-y-6">
        <DoseInput value={dose} onChange={setDose} />
        <RatioSlider value={ratio} onChange={setRatio} />
      </div>

      <YieldDisplay dose={dose} ratio={ratio} />

      <div className="border-t border-border pt-8 w-full">
        <ShotTimer />
      </div>
    </main>
  )
}
```

**Validation**:
```bash
cd apps/espresso-calculator && npm run build && npm run start
# Full app should work: input dose, adjust ratio, see yield, use timer
```

---

## Final Validation Checklist

```bash
# From apps/espresso-calculator directory:

# 1. Build passes
npm run build

# 2. Lint passes
npm run lint

# 3. Dev server works
npm run dev

# 4. TypeScript strict mode (check tsconfig.json has "strict": true)
grep -q '"strict": true' tsconfig.json && echo "PASS: Strict mode" || echo "FAIL"
```

## Success Criteria

- [ ] All 8 tasks completed with passing validations
- [ ] No TypeScript errors in strict mode
- [ ] Dark mode with copper accent visible
- [ ] All interactive elements (input, slider, timer) functional
- [ ] Mobile-responsive layout

---

## Notes for Implementation Agent

1. **Keep it simple**: This is a portfolio piece. Clean code > features.
2. **No over-engineering**: Skip database, skip complex state management.
3. **Focus on polish**: Smooth animations, proper spacing, monospace numbers.
4. **Test manually**: After each task, verify in browser before moving on.
