# Story PRP: Atlas (Barbell Plate Calculator)

## Overview

| Attribute | Value |
|-----------|-------|
| **Type** | New Feature (Greenfield App) |
| **Complexity** | Medium |
| **Estimated Tasks** | 9 |

## Description

Atlas is a visual barbell loading calculator. Users enter a target weight, and the app calculates which plates to load on each side. A dynamic SVG shows the barbell with colored plates. Users can toggle available plates in their inventory.

## Acceptance Criteria

- [ ] User can enter target weight in lbs
- [ ] App calculates plates per side using greedy algorithm
- [ ] Visual barbell SVG shows plates with realistic colors
- [ ] User can toggle available plates (45, 35, 25, 10, 5, 2.5)
- [ ] Handles impossible weights gracefully
- [ ] Default bar weight: 45 lbs (Olympic bar)
- [ ] Clean, metallic aesthetic with plate colors

## Technical Context

### Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui
- **State**: Zustand with persist (for plate inventory)
- **Visualization**: SVG for barbell

### Why Zustand?
User's plate inventory preference should persist across sessions. Simple persist middleware handles this.

### Key Algorithm

**Greedy Plate Calculation**:
```typescript
const PLATES = [45, 35, 25, 10, 5, 2.5] // lbs, per side

function calculatePlates(
  targetWeight: number,
  barWeight: number,
  availablePlates: number[]
): number[] {
  let remaining = (targetWeight - barWeight) / 2 // per side
  const result: number[] = []

  for (const plate of availablePlates.sort((a, b) => b - a)) {
    while (remaining >= plate) {
      result.push(plate)
      remaining -= plate
    }
  }

  return result // plates for ONE side
}
```

### Plate Colors (Standard)
- 45 lbs: Blue
- 35 lbs: Yellow
- 25 lbs: Green
- 10 lbs: White
- 5 lbs: Red
- 2.5 lbs: Gray

### Project Structure
```
apps/atlas/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/
│   │   ├── weight-input.tsx      # Target weight input
│   │   ├── barbell-visual.tsx    # SVG barbell display
│   │   ├── plate-inventory.tsx   # Toggle available plates
│   │   └── plate-list.tsx        # Text list of plates
│   ├── stores/
│   │   └── inventory-store.ts    # Zustand persist for plates
│   └── lib/
│       ├── utils.ts
│       └── plates.ts             # Plate constants and calc
├── package.json
├── next.config.ts
└── tailwind.config.ts
```

---

## Implementation Tasks

### Task 1: CREATE Next.js App Scaffold

**Action**: Initialize the atlas Next.js application.

**Files**:
- `apps/atlas/package.json`
- `apps/atlas/next.config.ts`
- `apps/atlas/tsconfig.json`
- `apps/atlas/tailwind.config.ts`
- `apps/atlas/src/app/layout.tsx`
- `apps/atlas/src/app/page.tsx`
- `apps/atlas/src/app/globals.css`

**Implementation Details**:
```bash
cd apps
npx create-next-app@latest atlas --typescript --tailwind --eslint --app --src-dir --no-import-alias
```

**Validation**:
```bash
cd apps/atlas && npm run dev
```

---

### Task 2: ADD Dependencies and shadcn/ui

**Action**: Install Zustand and initialize shadcn.

**Files**:
- `apps/atlas/package.json`
- `apps/atlas/components.json`
- `apps/atlas/src/lib/utils.ts`
- `apps/atlas/src/components/ui/input.tsx`
- `apps/atlas/src/components/ui/switch.tsx`

**Implementation Details**:
```bash
cd apps/atlas
npm install zustand
npx shadcn@latest init
# Select: New York style, Slate base, CSS variables: yes
npx shadcn@latest add input switch label
```

**Validation**:
```bash
grep -q "zustand" apps/atlas/package.json && echo "PASS"
```

---

### Task 3: CREATE Plate Constants and Calculator

**Action**: Define plate weights, colors, and calculation logic.

**Files**:
- `apps/atlas/src/lib/plates.ts`

**Implementation Details**:
```typescript
export const BAR_WEIGHT = 45 // Standard Olympic bar in lbs

export interface PlateInfo {
  weight: number
  color: string
  label: string
}

export const PLATES: PlateInfo[] = [
  { weight: 45, color: "#2563eb", label: "45 lb" },   // Blue
  { weight: 35, color: "#eab308", label: "35 lb" },   // Yellow
  { weight: 25, color: "#16a34a", label: "25 lb" },   // Green
  { weight: 10, color: "#f5f5f5", label: "10 lb" },   // White
  { weight: 5, color: "#dc2626", label: "5 lb" },     // Red
  { weight: 2.5, color: "#6b7280", label: "2.5 lb" }, // Gray
]

export function getPlateColor(weight: number): string {
  return PLATES.find((p) => p.weight === weight)?.color ?? "#888"
}

/**
 * Calculate plates needed per side using greedy algorithm
 * Returns array of plate weights for ONE side
 */
export function calculatePlates(
  targetWeight: number,
  availableWeights: number[]
): { plates: number[]; remainder: number } {
  let remaining = (targetWeight - BAR_WEIGHT) / 2
  const plates: number[] = []

  // Sort descending
  const sorted = [...availableWeights].sort((a, b) => b - a)

  for (const weight of sorted) {
    while (remaining >= weight) {
      plates.push(weight)
      remaining = Math.round((remaining - weight) * 10) / 10 // Handle float precision
    }
  }

  return { plates, remainder: Math.round(remaining * 10) / 10 }
}

/**
 * Format plates as human-readable string
 */
export function formatPlateList(plates: number[]): string {
  if (plates.length === 0) return "No plates needed"

  const counts: Record<number, number> = {}
  for (const p of plates) {
    counts[p] = (counts[p] || 0) + 1
  }

  return Object.entries(counts)
    .sort(([a], [b]) => Number(b) - Number(a))
    .map(([weight, count]) => `${count}×${weight}`)
    .join(" + ")
}
```

**Validation**:
```bash
npm run build
# Test: calculatePlates(135, [45,35,25,10,5,2.5]) => { plates: [45], remainder: 0 }
# Test: calculatePlates(225, [45,35,25,10,5,2.5]) => { plates: [45, 45], remainder: 0 }
```

---

### Task 4: CREATE Inventory Store with Persist

**Action**: Build Zustand store for available plates.

**Files**:
- `apps/atlas/src/stores/inventory-store.ts`

**Implementation Details**:
```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PLATES } from '@/lib/plates'

interface InventoryStore {
  availablePlates: number[]
  togglePlate: (weight: number) => void
  isAvailable: (weight: number) => boolean
}

const DEFAULT_PLATES = PLATES.map((p) => p.weight)

export const useInventoryStore = create<InventoryStore>()(
  persist(
    (set, get) => ({
      availablePlates: DEFAULT_PLATES,

      togglePlate: (weight) =>
        set((state) => ({
          availablePlates: state.availablePlates.includes(weight)
            ? state.availablePlates.filter((w) => w !== weight)
            : [...state.availablePlates, weight],
        })),

      isAvailable: (weight) => get().availablePlates.includes(weight),
    }),
    { name: 'atlas-inventory' }
  )
)
```

**Validation**:
```bash
npm run build
```

---

### Task 5: CREATE WeightInput Component

**Action**: Build target weight input with validation.

**Files**:
- `apps/atlas/src/components/weight-input.tsx`

**Implementation Details**:
```tsx
"use client"

import { Input } from "@/components/ui/input"
import { BAR_WEIGHT } from "@/lib/plates"

interface WeightInputProps {
  value: number
  onChange: (value: number) => void
}

export function WeightInput({ value, onChange }: WeightInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const num = parseFloat(e.target.value) || 0
    onChange(Math.max(BAR_WEIGHT, num)) // Minimum is bar weight
  }

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Target Weight (lbs)</label>
      <Input
        type="number"
        min={BAR_WEIGHT}
        step={5}
        value={value}
        onChange={handleChange}
        className="font-mono text-2xl text-center"
      />
      <p className="text-xs text-muted-foreground text-center">
        Bar weight: {BAR_WEIGHT} lbs
      </p>
    </div>
  )
}
```

**Validation**:
```bash
npm run build
```

---

### Task 6: CREATE PlateInventory Component

**Action**: Build toggle switches for available plates.

**Files**:
- `apps/atlas/src/components/plate-inventory.tsx`

**Implementation Details**:
```tsx
"use client"

import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { PLATES, getPlateColor } from "@/lib/plates"
import { useInventoryStore } from "@/stores/inventory-store"

export function PlateInventory() {
  const { availablePlates, togglePlate } = useInventoryStore()

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium">Available Plates</h3>
      <div className="grid grid-cols-2 gap-3">
        {PLATES.map((plate) => {
          const isChecked = availablePlates.includes(plate.weight)
          return (
            <div
              key={plate.weight}
              className="flex items-center justify-between p-2 rounded-lg border"
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-full border"
                  style={{ backgroundColor: plate.color }}
                />
                <Label htmlFor={`plate-${plate.weight}`}>
                  {plate.label}
                </Label>
              </div>
              <Switch
                id={`plate-${plate.weight}`}
                checked={isChecked}
                onCheckedChange={() => togglePlate(plate.weight)}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
```

**Validation**:
```bash
npm run build
# Manual: Toggle switches persist on refresh
```

---

### Task 7: CREATE BarbellVisual Component

**Action**: Build SVG visualization of loaded barbell.

**Files**:
- `apps/atlas/src/components/barbell-visual.tsx`

**Implementation Details**:
```tsx
import { getPlateColor } from "@/lib/plates"

interface BarbellVisualProps {
  plates: number[] // Plates for one side
}

export function BarbellVisual({ plates }: BarbellVisualProps) {
  const SLEEVE_LENGTH = 160
  const BAR_HEIGHT = 12
  const COLLAR_WIDTH = 8

  // Calculate plate widths (scaled by weight)
  const getPlateWidth = (weight: number) => Math.max(8, weight / 3)
  const getPlateHeight = (weight: number) => 20 + weight * 0.8

  // Build plates from collar outward
  let offset = COLLAR_WIDTH

  return (
    <div className="w-full overflow-x-auto py-4">
      <svg
        viewBox="0 0 400 80"
        className="w-full h-24"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Center bar */}
        <rect
          x={200 - 40}
          y={40 - BAR_HEIGHT / 2}
          width={80}
          height={BAR_HEIGHT}
          fill="#71717a"
          rx={2}
        />

        {/* Left sleeve */}
        <rect
          x={200 - 40 - SLEEVE_LENGTH}
          y={40 - BAR_HEIGHT / 2}
          width={SLEEVE_LENGTH}
          height={BAR_HEIGHT}
          fill="#a1a1aa"
          rx={1}
        />

        {/* Right sleeve */}
        <rect
          x={200 + 40}
          y={40 - BAR_HEIGHT / 2}
          width={SLEEVE_LENGTH}
          height={BAR_HEIGHT}
          fill="#a1a1aa"
          rx={1}
        />

        {/* Left plates (from center outward) */}
        {plates.map((weight, i) => {
          const plateWidth = getPlateWidth(weight)
          const plateHeight = getPlateHeight(weight)
          const x = 200 - 40 - offset - plateWidth
          offset += plateWidth + 2

          return (
            <rect
              key={`left-${i}`}
              x={x}
              y={40 - plateHeight / 2}
              width={plateWidth}
              height={plateHeight}
              fill={getPlateColor(weight)}
              stroke="#27272a"
              strokeWidth={1}
              rx={2}
            />
          )
        })}

        {/* Right plates (mirror) */}
        {(() => {
          let rightOffset = COLLAR_WIDTH
          return plates.map((weight, i) => {
            const plateWidth = getPlateWidth(weight)
            const plateHeight = getPlateHeight(weight)
            const x = 200 + 40 + rightOffset
            rightOffset += plateWidth + 2

            return (
              <rect
                key={`right-${i}`}
                x={x}
                y={40 - plateHeight / 2}
                width={plateWidth}
                height={plateHeight}
                fill={getPlateColor(weight)}
                stroke="#27272a"
                strokeWidth={1}
                rx={2}
              />
            )
          })
        })()}

        {/* Collars */}
        <rect
          x={200 - 40 - COLLAR_WIDTH}
          y={40 - 8}
          width={COLLAR_WIDTH}
          height={16}
          fill="#52525b"
          rx={1}
        />
        <rect
          x={200 + 40}
          y={40 - 8}
          width={COLLAR_WIDTH}
          height={16}
          fill="#52525b"
          rx={1}
        />
      </svg>
    </div>
  )
}
```

**Validation**:
```bash
npm run build
# Manual: SVG renders plates proportionally
```

---

### Task 8: CREATE PlateList Component

**Action**: Build text display of plate breakdown.

**Files**:
- `apps/atlas/src/components/plate-list.tsx`

**Implementation Details**:
```tsx
import { formatPlateList, BAR_WEIGHT } from "@/lib/plates"

interface PlateListProps {
  plates: number[]
  remainder: number
  targetWeight: number
}

export function PlateList({ plates, remainder, targetWeight }: PlateListProps) {
  const actualWeight = BAR_WEIGHT + plates.reduce((sum, p) => sum + p, 0) * 2

  return (
    <div className="text-center space-y-2">
      <div className="font-mono text-lg">
        <span className="text-muted-foreground">Per side: </span>
        <span className="font-bold">{formatPlateList(plates)}</span>
      </div>

      {remainder > 0 && (
        <p className="text-sm text-amber-600">
          Cannot reach exactly {targetWeight} lbs.
          Closest: {actualWeight} lbs (missing {remainder * 2} lbs)
        </p>
      )}

      {remainder === 0 && plates.length > 0 && (
        <p className="text-sm text-green-600">
          ✓ Exact weight achieved
        </p>
      )}
    </div>
  )
}
```

**Validation**:
```bash
npm run build
```

---

### Task 9: UPDATE Main Page with Complete UI

**Action**: Compose all components into the main page.

**Files**:
- `apps/atlas/src/app/page.tsx`

**Implementation Details**:
```tsx
"use client"

import { useState } from "react"
import { WeightInput } from "@/components/weight-input"
import { PlateInventory } from "@/components/plate-inventory"
import { BarbellVisual } from "@/components/barbell-visual"
import { PlateList } from "@/components/plate-list"
import { calculatePlates, BAR_WEIGHT } from "@/lib/plates"
import { useInventoryStore } from "@/stores/inventory-store"

export default function Home() {
  const [targetWeight, setTargetWeight] = useState(135)
  const availablePlates = useInventoryStore((s) => s.availablePlates)

  const { plates, remainder } = calculatePlates(targetWeight, availablePlates)

  return (
    <main className="min-h-screen p-6 max-w-lg mx-auto">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Atlas</h1>
        <p className="text-muted-foreground mt-1">
          Calculate your barbell setup
        </p>
      </header>

      <div className="space-y-8">
        <WeightInput value={targetWeight} onChange={setTargetWeight} />

        <BarbellVisual plates={plates} />

        <PlateList
          plates={plates}
          remainder={remainder}
          targetWeight={targetWeight}
        />

        <div className="border-t pt-6">
          <PlateInventory />
        </div>
      </div>
    </main>
  )
}
```

**Validation**:
```bash
cd apps/atlas && npm run build && npm run start
# Full flow: Enter weight → barbell updates → toggle plates → recalculates
```

---

## Final Validation Checklist

```bash
# From apps/atlas directory:

# 1. Build passes
npm run build

# 2. Lint passes
npm run lint

# 3. TypeScript strict mode
grep -q '"strict": true' tsconfig.json && echo "PASS"

# 4. Algorithm tests
# 135 lbs = one 45 per side
# 225 lbs = two 45s per side
# 315 lbs = three 45s per side

# 5. Inventory persists
# Manual: Toggle off a plate, refresh, verify still off
```

## Success Criteria

- [ ] All 9 tasks completed with passing validations
- [ ] Greedy algorithm calculates correct plates
- [ ] SVG barbell renders dynamically
- [ ] Plate colors match standard gym plates
- [ ] Inventory toggles persist via localStorage
- [ ] Impossible weights handled gracefully

---

## Notes for Implementation Agent

1. **Float precision**: Round remainders to avoid 0.0001 issues.
2. **Minimum weight**: Cannot go below bar weight (45 lbs).
3. **SVG scaling**: Use viewBox for responsive scaling.
4. **Plate stacking**: Plates render from collar outward.
