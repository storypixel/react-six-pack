---
name: wiggum-loop
description: Autonomous iteration loop using Ralph Wiggum plugin. USE when user says "do until done", "wiggum", "until done", "keep working until done", "loop until fixed", "don't stop until", or similar persistent iteration phrases.
---

# Ralph Wiggum Autonomous Loop

When the user wants you to keep working on something until it's done, use the Ralph Wiggum plugin.

## Trigger Phrases

- "do until done"
- "until done"
- "wiggum"
- "ralph"
- "keep working until done"
- "loop until fixed"
- "don't stop until"
- "keep going until"
- "iterate until"
- "fix everything"

## Usage

```bash
/ralph-loop "<task description>" --max-iterations <N> --completion-promise "DONE"
```

### Parameters

| Parameter | Default | Description |
|-----------|---------|-------------|
| `--max-iterations` | 30 | Maximum loops before stopping |
| `--completion-promise` | "DONE" | Word to output when complete |

## Examples

**Fix all TypeScript errors:**
```
/ralph-loop "Fix all TypeScript errors" --max-iterations 30 --completion-promise "DONE"
```

**Run tests until passing:**
```
/ralph-loop "Run tests and fix failures" --max-iterations 50 --completion-promise "DONE"
```

**Refactor a module:**
```
/ralph-loop "Refactor auth module to use new API" --max-iterations 40 --completion-promise "DONE"
```

## Best Use Cases

- Large refactors
- Fixing all lint/type errors
- Achieving test coverage
- Migrations
- Greenfield scaffolding
- Any task requiring persistent iteration

## Cancellation

To stop an active loop:
```
/cancel-ralph
```

## Workflow

1. User triggers with phrase like "keep going until done"
2. Clarify the specific task if not clear
3. Suggest appropriate `--max-iterations` based on task complexity
4. Run `/ralph-loop` with the task
5. Loop continues autonomously until complete or max iterations reached
