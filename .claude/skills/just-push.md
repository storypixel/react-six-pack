---
name: just-push
description: Quick commit and push with auto-generated message. Use when user says "just push" or "push [repo]"
---

# Just Push

When user says "just push" or "just push [repo-name]":

1. **Identify the repo** from context or user specification
2. **Check git status** to see what changed
3. **Generate a commit message** that is:
   - Descriptive but concise (under 72 chars if possible)
   - Uses active voice (Add, Update, Fix, Remove, Refactor)
   - NO mention of AI, Claude, assistants, or automation
   - NO emojis
   - NO "Co-Authored-By" headers
4. **Stage all changes**: `git add -A`
5. **Commit** with the generated message
6. **Push** to the appropriate remote/branch

## Message Style Examples

Good:
- "Add wheel pickers for percentage entry"
- "Fix BW navigation animation and scroll position"
- "Update pipeline scripts and add radar workflow"
- "Refactor weight entry into shared component"

Bad:
- "Various updates and improvements"
- "WIP"
- "Changes"
- "Updated files"

## Do NOT ask for confirmation

The whole point is speed. Just do it.
