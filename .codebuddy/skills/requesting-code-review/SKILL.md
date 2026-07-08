---
name: requesting-code-review
description: Use when completing tasks, implementing major features, or before merging to verify work meets requirements. Dispatches a code reviewer subagent via CodeBuddy's Task tool to catch issues before they cascade.
---

# Requesting Code Review

## Overview

Dispatch a code reviewer subagent to catch issues before they cascade. The reviewer gets precisely crafted context for evaluation — never the session's history.

**Core principle:** Review early, review often.

## When to Request Review

**Mandatory:**
- After each task in subagent-driven development
- After completing major feature
- Before merge to main

**Optional but valuable:**
- When stuck (fresh perspective)
- Before refactoring (baseline check)
- After fixing complex bug

## How to Request with CodeBuddy

### 1. Get git SHAs

Use `execute_command`:
```bash
BASE_SHA=$(git rev-parse HEAD~1)  # or origin/main
HEAD_SHA=$(git rev-parse HEAD)
```

### 2. Generate review diff

Use `execute_command` to generate a diff:
```bash
git diff $BASE_SHA..$HEAD_SHA > /tmp/review-diff.txt
```

### 3. Dispatch code reviewer subagent

Use CodeBuddy's `Task` tool with a detailed prompt:

```
Task tool parameters:
- subagent_name: "code-explorer"
- description: "Code review for [feature/branch]"
- prompt: |

  Review this code change:

  **Description:** [Brief summary of what was built]
  **Requirements:** [What it should do / plan reference]
  **Diff:** Read /tmp/review-diff.txt first

  Review for:
  1. Spec/requirements compliance — Does it do what was asked? Nothing extra?
  2. Code quality — Clean, tested, follows patterns?
  3. Edge cases and error handling
  4. YAGNI — Any features added that weren't requested?

  Report:
  - Strengths
  - Issues with severity (Critical/Important/Minor)
  - Assessment: Approved / Changes Needed
```

### 4. Act on feedback

- Fix Critical issues immediately
- Fix Important issues before proceeding
- Note Minor issues for later
- Push back if reviewer is wrong (with reasoning)

## Integration with Workflows

**Subagent-Driven Development:**
- Review after EACH task
- Catch issues before they compound
- Fix before moving to next task

**Executing Plans:**
- Review after each task or at natural checkpoints

**Ad-Hoc Development:**
- Review before merge
- Review when stuck

## Red Flags

**Never:**
- Skip review because "it's simple"
- Ignore Critical issues
- Proceed with unfixed Important issues
- Argue with valid technical feedback

**If reviewer wrong:**
- Push back with technical reasoning
- Show code/tests that prove it works
- Request clarification
