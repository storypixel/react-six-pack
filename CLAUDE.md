# React Six Pack

A portfolio of 6 independent React apps demonstrating modern best practices.

## Project Status

| App | Status | Folder |
|-----|--------|--------|
| Espresso Calculator | Done | `apps/espresso-calculator/` |
| Font Scale | Done | `apps/font-scale/` |
| Contrast Checker | Done | `apps/contrast-checker/` |
| Watson | Not Started | `apps/watson/` |
| Atlas | Not Started | `apps/atlas/` |
| Macro Calculator | Not Started | `apps/macro-calculator/` |

## Resuming Work

When user says "continue building" or "resume the projects":

1. Check which apps exist: `ls apps/`
2. Pick the next app from the order above
3. Execute its PRP: `/prp-core-execute PRPs/story_[app-name].md`

## Stack (All Apps)

- Next.js 15 (App Router)
- TypeScript (strict mode)
- Tailwind CSS + shadcn/ui
- Zustand + persist (only where localStorage needed)
- Zod (only where form validation needed)

## App Independence

Each app is completely standalone:
- Separate `package.json`
- Separate shadcn install
- No shared code between apps
- Can deploy any app independently

## To Run Any App

```bash
cd apps/[app-name]
npm install
npm run dev
```

## PRPs

Implementation plans for each app live in `PRPs/`:
- `story_espresso-calculator.md`
- `story_watson.md`
- `story_font-scale.md`
- `story_contrast-checker.md`
- `story_atlas.md`
- `story_macro-calculator.md`

## Commands Available

| Command | What It Does |
|---------|--------------|
| `/smart-commit` | Analyze changes, suggest commit |
| `/create-pr` | Create pull request |
| `/new-dev-branch` | Start new branch |
| `/debug-RCA` | Root cause analysis |
| `/prime-core` | Prime context with project knowledge |
| `/prp-core-create` | Create a new PRP |
| `/prp-core-execute` | Execute a PRP |
| `/review-general` | Code review |
| `/smart-resolver` | Merge conflict resolution |

## Skills Available

| Skill | When It Triggers |
|-------|------------------|
| `iterative-fix` | Fix errors until build passes |
| `deep-research` | Research before implementation |
| `wiggum-loop` | "Keep going until done" tasks |
| `worktree-manager` | Parallel development with worktrees |

## Literary Names

Two apps have literary names:
- **Watson**: Dr. Watson (Sherlock Holmes) documented everything meticulously
- **Atlas**: The titan who holds the weight of the world

## Git Rules

- Show commit message, wait for "yes"
- Never auto-push (user must say "push")
- No AI attribution, no emojis in commits
