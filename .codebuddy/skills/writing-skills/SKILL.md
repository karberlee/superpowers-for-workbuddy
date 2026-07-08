---
name: writing-skills
description: Use when creating new skills, editing existing skills, or verifying skills work before deployment. This is the meta-skill for authoring skills. Also use when contributing skills to the superpowers framework converted for CodeBuddy.
---

# Writing Skills

## Overview

**Writing skills IS Test-Driven Development applied to process documentation.**

Skills live in `.codebuddy/skills/<skill-name>/` for project scope, or `~/.codebuddy/skills/<skill-name>/` for user scope.

Write test cases (pressure scenarios), watch them fail (baseline behavior), write the skill (documentation), watch tests pass (agents comply), and refactor (close loopholes).

**Core principle:** If an agent was not watched failing without the skill, there is no way to know if the skill teaches the right thing.

**REQUIRED BACKGROUND:** Must understand test-driven-development skill before using this skill.

## What is a Skill?

A **skill** is a reference guide for proven techniques, patterns, or tools. Skills help future agents find and apply effective approaches.

**Skills are:** Reusable techniques, patterns, tools, reference guides
**Skills are NOT:** Narratives about how a problem was solved once

## Skill Structure

```
.codebuddy/skills/
  skill-name/
    SKILL.md              # Main reference (required)
    scripts/              # Optional: executable tools
    references/           # Optional: documentation to load as needed
    assets/               # Optional: files used in output
```

## SKILL.md Structure

**Frontmatter (YAML):**
```yaml
---
name: skill-name-with-hyphens
description: Use when [specific triggering conditions and symptoms]
---
```

- `name`: Letters, numbers, hyphens only
- `description`: Third-person, "Use when..." to focus on triggering conditions
- **CRITICAL:** Description = When to Use, NOT What the Skill Does. Never summarize workflow in description.
- Keep under 500 characters if possible

**Body structure:**
```markdown
# Skill Name

## Overview
What is this? Core principle in 1-2 sentences.

## When to Use
Bullet list with symptoms and use cases
When NOT to use

## The Process
Step-by-step workflow

## Key Principles

## Quick Reference
Table or bullets for scanning

## Common Mistakes
What goes wrong + fixes

## Red Flags - STOP
```
## Skill Discovery Optimization (SDO)

**Critical:** Future agents need to FIND the skill.

### 1. Rich Description Field

Description should ONLY describe triggering conditions. Do NOT summarize workflow in description.

```
# ❌ BAD: Summarizes workflow
description: Use when executing plans - dispatches subagent per task with code review between tasks

# ❌ BAD: Too much process detail  
description: Use for TDD - write test first, watch it fail, write minimal code, refactor

# ✅ GOOD: Just triggering conditions
description: Use when implementing any feature or bugfix, before writing implementation code
```

### 2. Keyword Coverage

Use words an agent would search for:
- Error messages: "Hook timed out", "ENOTEMPTY", "race condition"
- Symptoms: "flaky", "hanging", "zombie", "pollution"
- Synonyms: "timeout/hang/freeze", "cleanup/teardown/afterEach"
- Tools: Actual commands, library names, file types

### 3. Descriptive Naming

Use active voice, verb-first:
- ✅ `using-git-worktrees` not `git-worktree-usage`
- ✅ `writing-skills` not `skill-creation`

## Writing Style Rules

1. Write in imperative/infinitive form (verb-first instructions), not second person
2. Be concise — frequently-loaded skills should aim for <200 words
3. Use cross-references instead of repeating content
4. One excellent example beats many mediocre ones
5. Match the form to the failure type:
   - Skips rule under pressure → Prohibition + rationalization table + red flags
   - Wrong output shape → Positive recipe describing what output IS
   - Omits required elements → Structural: REQUIRED field
   - Behavior should depend on condition → Conditional on observable predicate

## Bulletproofing Against Rationalization

Skills that enforce discipline need to resist rationalization:

1. **Close every loophole explicitly** — Don't just state the rule, forbid specific workarounds
2. **Address "Spirit vs Letter" arguments** — Add: "Violating the letter of the rules is violating the spirit of the rules."
3. **Build Rationalization Table** — Every excuse agents make goes in the table
4. **Create Red Flags List** — Make it easy for agents to self-check

## Conversion Notes for CodeBuddy

When converting superpowers skills to CodeBuddy format:

1. **Tool references** — Map subagent dispatch to CodeBuddy's `Task` tool; parallel dispatch to parallel `Task` calls or team mode
2. **Paths** — Use `.codebuddy/skills/` instead of `skills/`
3. **Bootstrap** — The `using-superpowers` skill serves as the bootstrap, teaching how to invoke other skills
4. **Hook mechanism** — CodeBuddy auto-discovers skills; no session-start hook needed
5. **Remove platform-specific sections** — Strip Claude Code, Cursor, Kimi, Codex, Pi-specific references
6. **Keep methodology intact** — The process, anti-patterns, rationalization tables, and red flags remain the same

## Common Rationalizations for Skipping Testing

| Excuse | Reality |
|--------|---------|
| "Skill is obviously clear" | Clear to the author ≠ clear to other agents. Test it. |
| "It's just a reference" | References can have gaps. Test retrieval. |
| "Testing is overkill" | Untested skills have issues. Always. |
| "No time to test" | Deploying untested skill wastes more time fixing it later. |

**All of these mean: Test before deploying. No exceptions.**

## The Bottom Line

**Creating skills IS TDD for process documentation.**

Same Iron Law: No skill without failing test first.
Same cycle: RED (baseline) → GREEN (write skill) → REFACTOR (close loopholes).
Same benefits: Better quality, fewer surprises, bulletproof results.
