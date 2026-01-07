---
name: deep-research
description: Multi-source research using subagents and web search for thorough investigation
---

# Deep Research Skill

Use when you need thorough investigation before implementation.

## When to Use

- New library or framework integration
- Architecture decisions with multiple options
- Debugging complex issues with unknown root cause
- Understanding unfamiliar codebases

## Process

### 1. Define the Question
Be specific about what you need to learn.

### 2. Multi-Source Research

| Source | Tool | Use For |
|--------|------|---------|
| Context7 | `mcp__context7__query-docs` | Library documentation |
| Web Search | `WebSearch` | Recent articles, Stack Overflow |
| Codebase | `Grep`, `Glob` | Existing patterns |
| GitHub | `WebFetch` | Issues, discussions |

### 3. Parallel Investigation
Launch multiple searches in parallel when sources are independent.

### 4. Synthesize Findings
Combine information from all sources into actionable recommendations.

## Research Template

```markdown
## Question
[What are we trying to learn?]

## Sources Consulted
- [ ] Context7 docs
- [ ] Web search
- [ ] Existing codebase
- [ ] GitHub issues

## Findings
[Key discoveries]

## Recommendation
[What to do based on research]
```

## Anti-Patterns

- Assuming based on outdated knowledge
- Using only one source
- Skipping research for "simple" things that turn into rabbit holes
