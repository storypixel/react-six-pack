# React Six Pack: Project Handoff

## What This Is

A portfolio project containing 6 small, polished React applications demonstrating modern best practices. Each app is completely independent and can be deployed separately.

## Project Location

```
/Users/swilson/Projects/in-progress/command-center/projects/active/react-six-pack/
```

## The 6 Apps

| App | Description | Key Features |
|-----|-------------|--------------|
| **Espresso Calculator** | Ratio calculator for espresso brewing | Dose input, ratio slider, yield output, shot timer |
| **Watson** | Espresso shot logger (named after Dr. Watson, the documenter) | Form input, rating system, persistent history, Zod validation |
| **Font Scale** | Typography scale visualizer | Base size slider, scale ratio select, live preview, CSS export |
| **Contrast Checker** | WCAG color contrast checker | Hex inputs, live preview, AA/AAA badges, random accessible pairs |
| **Atlas** | Barbell plate calculator (named after the titan) | Weight input, SVG barbell visualization, plate inventory toggles |
| **Macro Calculator** | Quick macro/calorie estimator | Protein/carbs/fat sliders, donut chart, daily total accumulator |

## Technology Stack

All apps share these conventions (but no shared code):

| Layer | Technology | Notes |
|-------|------------|-------|
| Framework | Next.js 15 (App Router) | Each app is standalone |
| Language | TypeScript (strict mode) | Non-negotiable |
| Styling | Tailwind CSS + shadcn/ui | Copy-paste components |
| Client State | useState (default), Zustand (when persisting) | Simple first |
| Validation | Zod | Only where forms exist |
| Visualization | Raw SVG | No chart libraries |

**Deliberately excluded**: SQLite, Drizzle, TanStack Query, Redux, chart libraries

## Project Structure

```
react-six-pack/
├── HANDOFF.md              # This file
├── README.md               # Project overview
├── Obsidian/
│   ├── Ideas.md            # Original app concepts
│   └── React-Best-Practices.md
├── PRPs/                   # Implementation plans (one per app)
│   ├── story_espresso-calculator.md
│   ├── story_watson.md
│   ├── story_font-scale.md
│   ├── story_contrast-checker.md
│   ├── story_atlas.md
│   └── story_macro-calculator.md
└── apps/                   # App source code (to be created)
    ├── espresso-calculator/
    ├── watson/
    ├── font-scale/
    ├── contrast-checker/
    ├── atlas/
    └── macro-calculator/
```

## PRP Files Explained

Each PRP (Planning/Research/Planning) file in `PRPs/` contains:

1. **Overview**: App type, complexity, task count
2. **Description**: What the app does
3. **Acceptance Criteria**: Checkbox list of requirements
4. **Technical Context**: Stack decisions, project structure, key patterns
5. **Implementation Tasks**: Numbered atomic tasks with:
   - Action verb (CREATE, UPDATE, ADD)
   - Files affected
   - Code snippets
   - Validation commands
6. **Final Validation Checklist**: Commands to verify completion
7. **Notes for Implementation**: Gotchas and tips

## App Independence

Each app is completely standalone:

- **Separate package.json**: Own dependencies
- **Separate shadcn install**: Components copied into each app
- **No cross-imports**: Zero shared code between apps
- **Independent builds**: `cd apps/espresso-calculator && npm run build`
- **Independent deploy**: Any app can go to Vercel alone

## Shared Patterns (Not Shared Code)

All apps follow these conventions:

### File Structure
```
src/
├── app/           # Next.js App Router
├── components/
│   └── ui/        # shadcn primitives
├── hooks/         # Custom hooks
├── stores/        # Zustand (if needed)
├── lib/           # Utilities
└── types/         # TypeScript interfaces
```

### State Management Progression
```tsx
// Level 1: Local state (default)
const [value, setValue] = useState(0)

// Level 2: Derived state (never store what you can calculate)
const result = value * multiplier

// Level 3: Persisted state (only when needed)
const useStore = create<Store>()(
  persist((set) => ({ ... }), { name: 'key' })
)
```

### Component Pattern
```tsx
"use client"

interface Props {
  value: number
  onChange: (value: number) => void
}

export function ComponentName({ value, onChange }: Props) {
  return (...)
}
```

## Implementation Order

Build in this sequence (simple to complex):

| Order | App | Complexity | New Concepts |
|-------|-----|------------|--------------|
| 1 | Espresso Calculator | Lowest | Base patterns, custom hooks |
| 2 | Font Scale | Low | Derived state, clipboard API |
| 3 | Contrast Checker | Low-Medium | Color math algorithms |
| 4 | Watson | Low-Medium | Zustand persist, Zod validation |
| 5 | Atlas | Medium | SVG visualization, greedy algorithm |
| 6 | Macro Calculator | Medium | SVG donut chart, neumorphic UI |

## How to Implement an App

For each app:

1. **Read the PRP**: `PRPs/story_[app-name].md`
2. **Create the scaffold**:
   ```bash
   cd apps
   npx create-next-app@latest [app-name] --typescript --tailwind --eslint --app --src-dir --no-import-alias
   ```
3. **Initialize shadcn**:
   ```bash
   cd [app-name]
   npx shadcn@latest init
   npx shadcn@latest add [components needed]
   ```
4. **Follow tasks sequentially**: Each task in the PRP has code snippets and validation
5. **Run validation**: Each task ends with a validation command
6. **Run final checklist**: End of PRP has full validation suite

## How to Run Any App

```bash
cd apps/[app-name]
npm install
npm run dev        # http://localhost:3000
npm run build      # Production build
npm run start      # Production server
```

## Key Files to Read First

1. `PRPs/story_espresso-calculator.md` - Simplest app, establishes patterns
2. `Obsidian/React-Best-Practices.md` - Coding conventions
3. This file for overall context

## Success Criteria

An app is complete when:

- [ ] All PRP tasks have passing validations
- [ ] `npm run build` succeeds with no errors
- [ ] `npm run lint` passes
- [ ] TypeScript strict mode enabled
- [ ] Manual testing confirms all acceptance criteria
- [ ] Mobile responsive

## Notes

- **No monorepo tooling**: Just 6 independent Next.js projects
- **No database**: All persistence is localStorage via Zustand
- **No external APIs**: Everything runs client-side
- **Focus on polish**: These are portfolio pieces, not MVPs
