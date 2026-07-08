---
name: writing-skills
version: 1.0.0
description: |
  TRIGGER when: creating new skills, editing existing skills, or verifying skills work before deployment. User says "编写技能", "创建skill", "create skill", "write skill", "制作skill", "new skill".
  This is the meta-skill for authoring skills. Also use when contributing skills to the superpowers framework converted for WorkBuddy.
  DO NOT TRIGGER when: just discussing what skills do, listing skills, or invoking skills (not creating them).
description_zh: "编写技能 — WorkBuddy 技能创作元技能，包含技能结构、发现优化(SDO)、防抵触加固和平台转换指南"
description_en: "Writing Skills — meta-skill for authoring WorkBuddy skills, covering structure, SDO, bulletproofing, and conversion"
license: MIT
allowed-tools:
  - Read
  - Write
  - Bash
metadata:
  category: coding
  author: "superpowers"
agent_created: true
triggers:
  - keywords:
      - 编写技能
      - 创建技能
      - 编写skill
      - 制作skill
      - create skill
      - write skill
      - new skill
      - 元技能
      - edit skill
      - 修改技能
      - verify skill
    context: codebase
---

# Writing Skills

## Overview

**Writing skills IS Test-Driven Development applied to process documentation.**

Skills live in `.workbuddy/skills/<category>/<skill-name>/` for project scope, or `~/.workbuddy/skills/<category>/<skill-name>/` for user scope.

Write test cases (pressure scenarios), watch them fail (baseline behavior), write the skill (documentation), watch tests pass (agents comply), and refactor (close loopholes).

**Core principle:** If an agent was not watched failing without the skill, there is no way to know if the skill teaches the right thing.

**REQUIRED BACKGROUND:** Must understand test-driven-development skill before using this skill.

## What is a Skill?

A **skill** is a reference guide for proven techniques, patterns, or tools. Skills help future agents find and apply effective approaches.

**Skills are:** Reusable techniques, patterns, tools, reference guides
**Skills are NOT:** Narratives about how a problem was solved once

## Skill Structure

```
.workbuddy/skills/
  category/
    skill-name/
      SKILL.md              # Main reference (required)
      scripts/              # Optional: executable tools
      references/           # Optional: documentation to load as needed
      assets/               # Optional: files used in output
```

## SKILL.md Structure

**Frontmatter (YAML) for WorkBuddy:**

```yaml
---
name: skill-name-with-hyphens
version: 1.0.0
description: |
  TRIGGER when: [specific triggering conditions and symptoms].
  [Extended description of what the skill does.]
  DO NOT TRIGGER when: [exclusion conditions].
description_zh: "中文描述 — 简要说明技能用途"
description_en: "English description — brief purpose"
license: MIT
allowed-tools:
  - Read
  - Write
  - Bash
metadata:
  category: coding
  author: "superpowers"
  agent_created: true
triggers:
  - keywords:
      - keyword1
      - 中文关键词
    context: codebase
---
```

- `name`: Letters, numbers, hyphens only
- `description`: Include "TRIGGER when" to focus on triggering conditions, and "DO NOT TRIGGER when" for exclusions
- `triggers`: List of keywords and context for auto-detection
- **CRITICAL:** Include both English and Chinese keywords in triggers for bilingual coverage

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

Use words an agent would search for + Chinese equivalents:
- Error messages: "Hook timed out", "ENOTEMPTY", "race condition"
- Symptoms: "flaky", "hanging", "zombie", "pollution"
- Chinese synonyms: "超时/挂起/卡住", "清理/拆卸/afterEach"
- Tools: Actual commands, library names, file types

### 3. Descriptive Naming

Use active voice, verb-first:
- ✅ `using-git-worktrees` not `git-worktree-usage`
- ✅ `writing-skills` not `skill-creation`
- ✅ `systematic-debugging` not `debugging-techniques`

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

## Conversion Notes for WorkBuddy

When converting superpowers skills to WorkBuddy format:

1. **Frontmatter** — Use WorkBuddy's extended YAML format with `version`, `description_zh`, `description_en`, `allowed-tools`, `metadata`, and `triggers`
2. **Paths** — Use `.workbuddy/skills/<category>/` instead of `skills/`
3. **Categories** — Place skills in appropriate category directories (e.g., `coding/`, `devops/`, `data/`)
4. **Bootstrap** — The `using-superpowers` skill serves as the bootstrap, teaching how to invoke other skills
5. **Auto-discovery** — WorkBuddy auto-discovers skills from `.workbuddy/skills/`; no session-start hook needed
6. **Remove platform-specific sections** — Strip Claude Code, Cursor, Kimi, Codex, Pi-specific references
7. **Add Chinese support** — Include `description_zh` and Chinese keywords in triggers
8. **Keep methodology intact** — The process, anti-patterns, rationalization tables, and red flags remain the same

## Common Rationalizations for Skipping Testing

| Excuse | Reality |
|--------|---------|
| "Skill is obviously clear" | Clear to the author != clear to other agents. Test it. |
| "It's just a reference" | References can have gaps. Test retrieval. |
| "Testing is overkill" | Untested skills have issues. Always. |
| "No time to test" | Deploying untested skill wastes more time fixing it later. |

**All of these mean: Test before deploying. No exceptions.**

## The Bottom Line

**Creating skills IS TDD for process documentation.**

Same Iron Law: No skill without failing test first.
Same cycle: RED (baseline) → GREEN (write skill) → REFACTOR (close loopholes).
Same benefits: Better quality, fewer surprises, bulletproof results.
