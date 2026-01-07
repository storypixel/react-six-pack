---
name: session-init
description: Initialize a development session with project context loading
---

# Session Initialization

Run at the start of any session to load essential context.

## For Any Project

1. **Identify the project** from user's request or working directory

2. **Check for project CLAUDE.md**
   ```bash
   cat [project-path]/CLAUDE.md
   ```

3. **Check Git Status**
   ```bash
   git status --short
   ```

4. **Recent Changes**
   ```bash
   git log --oneline -5
   ```

5. **Check for project-specific rules**
   ```bash
   ls -la [project-path]/.claude/rules/
   ```

## Active Projects Quick Reference

| Project | Path | Type |
|---------|------|------|
| Calcuweighter | `projects/active/Calcuweighter` | iOS |
| n8n-ai-pipeline | `projects/active/n8n-ai-pipeline` | Python |

## Session Ready Checklist

- [ ] Project identified
- [ ] CLAUDE.md read
- [ ] Git status known
- [ ] Recent commits reviewed
- [ ] Ready to work
