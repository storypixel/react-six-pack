---
name: iterative-fix
description: Fix errors iteratively until build/test passes. Uses Ralph Wiggum pattern for persistence.
---

# Iterative Fix

Fix errors one at a time until the build/test/lint succeeds.

## The Loop

```
1. Run command (build/test/lint)
2. If errors → Fix ONE error → Goto 1
3. If success → Done
```

## Quick Start

```bash
# Run the failing command
bun run build 2>&1

# Parse error: file:line, error message
# Fix ONE thing
# Re-run immediately
# Repeat until green
```

## For Persistent Tasks

If the task needs many iterations (large refactor, migration), invoke the `ralph-wiggum` skill to enable autonomous looping.

## Error Patterns by Language

| Language | Error Pattern | Location Format |
|----------|---------------|-----------------|
| TypeScript | `error TS`, `Cannot find` | `file.ts:42:10` |
| Swift | `error:`, `BUILD FAILED` | `file.swift:42:10` |
| Python | `SyntaxError`, `TypeError` | `File "file.py", line 42` |
| Rust | `error[E`, `cannot find` | `file.rs:42:10` |

## Rules

- Fix ONE error at a time (cascading fixes)
- Re-run after EACH fix (verify progress)
- Stop if same error repeats 3x (deeper issue)
- Never delete tests to make them pass
- Ask for help if stuck
