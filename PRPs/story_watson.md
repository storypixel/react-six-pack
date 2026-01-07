# Story PRP: Watson (Espresso Extraction Logger)

## Overview

| Attribute | Value |
|-----------|-------|
| **Type** | New Feature (Greenfield App) |
| **Complexity** | Low-Medium |
| **Estimated Tasks** | 9 |

## Description

Watson is a minimalist extraction logger for espresso enthusiasts. Users log shot parameters (grind, dose, yield, time) with a rating, building a history to track taste over time. Data persists locally via Zustand.

## Acceptance Criteria

- [ ] User can input: Grind setting (number), Dose (g), Yield (g), Time (s)
- [ ] User can rate shot 1-5 using coffee bean icons
- [ ] User can save shot to history
- [ ] History displays as scrollable card list (newest first)
- [ ] Data persists across page refreshes (localStorage)
- [ ] User can delete individual shots
- [ ] Minimalist card-based aesthetic

## Technical Context

### Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui
- **State**: Zustand with persist middleware (localStorage)
- **Validation**: Zod for form validation

### Why Zustand?
This app has client-only state that needs persistence. Zustand's persist middleware is perfect: simple API, localStorage out of the box, TypeScript-friendly.

### Project Structure
```
apps/watson/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                  # shadcn components
│   │   ├── shot-form.tsx        # Input form for new shots
│   │   ├── rating-picker.tsx    # 1-5 bean rating selector
│   │   ├── shot-card.tsx        # Individual shot display
│   │   └── shot-list.tsx        # History list
│   ├── stores/
│   │   └── shot-store.ts        # Zustand store with persist
│   ├── lib/
│   │   ├── utils.ts
│   │   └── schemas.ts           # Zod validation schemas
│   └── types/
│       └── shot.ts              # Shot type definition
├── package.json
├── next.config.ts
├── tailwind.config.ts
└── components.json
```

### Key Patterns

**Shot Type**:
```typescript
interface Shot {
  id: string
  grind: number      // e.g., 15 (arbitrary scale)
  dose: number       // grams
  yield: number      // grams
  time: number       // seconds
  rating: 1 | 2 | 3 | 4 | 5
  createdAt: Date
}
```

**Zustand Store with Persist**:
```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ShotStore {
  shots: Shot[]
  addShot: (shot: Omit<Shot, 'id' | 'createdAt'>) => void
  deleteShot: (id: string) => void
}

export const useShotStore = create<ShotStore>()(
  persist(
    (set) => ({
      shots: [],
      addShot: (shot) => set((state) => ({
        shots: [{
          ...shot,
          id: crypto.randomUUID(),
          createdAt: new Date()
        }, ...state.shots]
      })),
      deleteShot: (id) => set((state) => ({
        shots: state.shots.filter((s) => s.id !== id)
      })),
    }),
    { name: 'watson-storage' }
  )
)
```

**Zod Schema**:
```typescript
import { z } from 'zod'

export const shotSchema = z.object({
  grind: z.number().min(1).max(50),
  dose: z.number().min(10).max(25),
  yield: z.number().min(20).max(80),
  time: z.number().min(15).max(60),
  rating: z.number().min(1).max(5),
})
```

---

## Implementation Tasks

### Task 1: CREATE Next.js App Scaffold

**Action**: Initialize the watson Next.js application.

**Files**:
- `apps/watson/package.json`
- `apps/watson/next.config.ts`
- `apps/watson/tsconfig.json`
- `apps/watson/tailwind.config.ts`
- `apps/watson/src/app/layout.tsx`
- `apps/watson/src/app/page.tsx`
- `apps/watson/src/app/globals.css`

**Implementation Details**:
```bash
cd apps
npx create-next-app@latest watson --typescript --tailwind --eslint --app --src-dir --no-import-alias
```

**Validation**:
```bash
cd apps/watson && npm run dev
# Visit http://localhost:3000
```

---

### Task 2: ADD Dependencies (Zustand, Zod, shadcn)

**Action**: Install Zustand, Zod, and initialize shadcn/ui.

**Files**:
- `apps/watson/package.json` (updated)
- `apps/watson/components.json`
- `apps/watson/src/lib/utils.ts`

**Implementation Details**:
```bash
cd apps/watson
npm install zustand zod
npx shadcn@latest init
# Select: New York style, Slate base, CSS variables: yes
npx shadcn@latest add button input card
```

**Validation**:
```bash
grep -q "zustand" apps/watson/package.json && echo "PASS: Zustand installed"
grep -q "zod" apps/watson/package.json && echo "PASS: Zod installed"
```

---

### Task 3: CREATE Types and Schemas

**Action**: Define Shot type and Zod validation schema.

**Files**:
- `apps/watson/src/types/shot.ts`
- `apps/watson/src/lib/schemas.ts`

**Implementation Details**:

`types/shot.ts`:
```typescript
export interface Shot {
  id: string
  grind: number
  dose: number
  yield: number
  time: number
  rating: 1 | 2 | 3 | 4 | 5
  createdAt: string // ISO string for serialization
}

export type NewShot = Omit<Shot, 'id' | 'createdAt'>
```

`lib/schemas.ts`:
```typescript
import { z } from 'zod'

export const shotSchema = z.object({
  grind: z.coerce.number().min(1, "Min 1").max(50, "Max 50"),
  dose: z.coerce.number().min(10, "Min 10g").max(25, "Max 25g"),
  yield: z.coerce.number().min(20, "Min 20g").max(80, "Max 80g"),
  time: z.coerce.number().min(15, "Min 15s").max(60, "Max 60s"),
  rating: z.coerce.number().min(1).max(5),
})

export type ShotFormData = z.infer<typeof shotSchema>
```

**Validation**:
```bash
npm run build # TypeScript compilation passes
```

---

### Task 4: CREATE Zustand Store with Persist

**Action**: Build the shot store with localStorage persistence.

**Files**:
- `apps/watson/src/stores/shot-store.ts`

**Implementation Details**:
```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Shot, NewShot } from '@/types/shot'

interface ShotStore {
  shots: Shot[]
  addShot: (shot: NewShot) => void
  deleteShot: (id: string) => void
  clearAll: () => void
}

export const useShotStore = create<ShotStore>()(
  persist(
    (set) => ({
      shots: [],
      addShot: (shot) =>
        set((state) => ({
          shots: [
            {
              ...shot,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString(),
            },
            ...state.shots,
          ],
        })),
      deleteShot: (id) =>
        set((state) => ({
          shots: state.shots.filter((s) => s.id !== id),
        })),
      clearAll: () => set({ shots: [] }),
    }),
    { name: 'watson-storage' }
  )
)
```

**Validation**:
```bash
npm run build # No TypeScript errors
# Manual: Add shot, refresh page, data persists
```

---

### Task 5: CREATE RatingPicker Component

**Action**: Build interactive 1-5 coffee bean rating selector.

**Files**:
- `apps/watson/src/components/rating-picker.tsx`

**Implementation Details**:
```tsx
"use client"

import { cn } from "@/lib/utils"

interface RatingPickerProps {
  value: number
  onChange: (rating: number) => void
}

export function RatingPicker({ value, onChange }: RatingPickerProps) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((rating) => (
        <button
          key={rating}
          type="button"
          onClick={() => onChange(rating)}
          className={cn(
            "text-2xl transition-transform hover:scale-110",
            rating <= value ? "opacity-100" : "opacity-30"
          )}
          aria-label={`Rate ${rating} out of 5`}
        >
          ☕
        </button>
      ))}
    </div>
  )
}
```

**Validation**:
```bash
npm run build # No errors
# Manual: Clicking beans updates selection visually
```

---

### Task 6: CREATE ShotForm Component

**Action**: Build the input form with Zod validation.

**Files**:
- `apps/watson/src/components/shot-form.tsx`

**Implementation Details**:
```tsx
"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { RatingPicker } from "./rating-picker"
import { useShotStore } from "@/stores/shot-store"
import { shotSchema } from "@/lib/schemas"

export function ShotForm() {
  const addShot = useShotStore((state) => state.addShot)
  const [grind, setGrind] = useState("")
  const [dose, setDose] = useState("18")
  const [yield_, setYield] = useState("36")
  const [time, setTime] = useState("28")
  const [rating, setRating] = useState(3)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const result = shotSchema.safeParse({
      grind,
      dose,
      yield: yield_,
      time,
      rating,
    })

    if (!result.success) {
      setError(result.error.errors[0]?.message ?? "Invalid input")
      return
    }

    addShot(result.data as { grind: number; dose: number; yield: number; time: number; rating: 1 | 2 | 3 | 4 | 5 })

    // Reset form
    setGrind("")
    setDose("18")
    setYield("36")
    setTime("28")
    setRating(3)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-muted-foreground">Grind</label>
          <Input
            type="number"
            placeholder="15"
            value={grind}
            onChange={(e) => setGrind(e.target.value)}
            className="font-mono"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground">Dose (g)</label>
          <Input
            type="number"
            step="0.1"
            value={dose}
            onChange={(e) => setDose(e.target.value)}
            className="font-mono"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground">Yield (g)</label>
          <Input
            type="number"
            step="0.1"
            value={yield_}
            onChange={(e) => setYield(e.target.value)}
            className="font-mono"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground">Time (s)</label>
          <Input
            type="number"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="font-mono"
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <RatingPicker value={rating} onChange={setRating} />
        <Button type="submit">Log Shot</Button>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}
    </form>
  )
}
```

**Validation**:
```bash
npm run build
# Manual: Form validates input, shows errors for invalid data
```

---

### Task 7: CREATE ShotCard Component

**Action**: Build card component for displaying individual shots.

**Files**:
- `apps/watson/src/components/shot-card.tsx`

**Implementation Details**:
```tsx
"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Shot } from "@/types/shot"
import { useShotStore } from "@/stores/shot-store"

interface ShotCardProps {
  shot: Shot
}

export function ShotCard({ shot }: ShotCardProps) {
  const deleteShot = useShotStore((state) => state.deleteShot)
  const ratio = (shot.yield / shot.dose).toFixed(1)

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <div className="font-mono text-lg">
              1:{ratio} in {shot.time}s
            </div>
            <div className="text-sm text-muted-foreground">
              {shot.dose}g → {shot.yield}g · Grind {shot.grind}
            </div>
            <div className="text-xs text-muted-foreground">
              {new Date(shot.createdAt).toLocaleDateString()}
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="text-lg">
              {"☕".repeat(shot.rating)}
              <span className="opacity-20">{"☕".repeat(5 - shot.rating)}</span>
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => deleteShot(shot.id)}
              className="text-muted-foreground hover:text-destructive"
            >
              Delete
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
```

**Validation**:
```bash
npm run build
# Manual: Card displays shot info correctly, delete works
```

---

### Task 8: CREATE ShotList Component

**Action**: Build scrollable list of shot history.

**Files**:
- `apps/watson/src/components/shot-list.tsx`

**Implementation Details**:
```tsx
"use client"

import { useShotStore } from "@/stores/shot-store"
import { ShotCard } from "./shot-card"

export function ShotList() {
  const shots = useShotStore((state) => state.shots)

  if (shots.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-12">
        No shots logged yet. Start tracking!
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {shots.map((shot) => (
        <ShotCard key={shot.id} shot={shot} />
      ))}
    </div>
  )
}
```

**Validation**:
```bash
npm run build
# Manual: Empty state shows, list populates with shots
```

---

### Task 9: UPDATE Main Page with Complete UI

**Action**: Compose all components into the main page.

**Files**:
- `apps/watson/src/app/page.tsx`

**Implementation Details**:
```tsx
import { ShotForm } from "@/components/shot-form"
import { ShotList } from "@/components/shot-list"

export default function Home() {
  return (
    <main className="min-h-screen p-6 max-w-md mx-auto">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Watson</h1>
        <p className="text-sm text-muted-foreground">
          Track your espresso extractions
        </p>
      </header>

      <section className="mb-8 p-4 border rounded-lg bg-card">
        <ShotForm />
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-4">History</h2>
        <ShotList />
      </section>
    </main>
  )
}
```

**Validation**:
```bash
cd apps/watson && npm run build && npm run start
# Full flow: Add shot → appears in list → refresh page → data persists → delete works
```

---

## Final Validation Checklist

```bash
# From apps/watson directory:

# 1. Build passes
npm run build

# 2. Lint passes
npm run lint

# 3. TypeScript strict mode
grep -q '"strict": true' tsconfig.json && echo "PASS"

# 4. Zustand persist works
# Manual: Add shot, refresh, verify data persists

# 5. Zod validation works
# Manual: Enter invalid data, verify error message
```

## Success Criteria

- [ ] All 9 tasks completed with passing validations
- [ ] Zustand store persists to localStorage
- [ ] Zod validates form inputs with error messages
- [ ] Shot history displays newest first
- [ ] Delete functionality works
- [ ] Mobile-responsive card layout

---

## Notes for Implementation Agent

1. **Zustand hydration**: The store hydrates on client. Wrap with Suspense if needed.
2. **Date serialization**: Store dates as ISO strings for localStorage compatibility.
3. **Form reset**: Clear form after successful submission.
4. **Accessibility**: Ensure rating picker has proper aria labels.
