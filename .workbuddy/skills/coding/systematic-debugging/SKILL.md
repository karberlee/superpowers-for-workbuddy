---
name: systematic-debugging
version: 1.0.0
description: |
  TRIGGER when: encountering any bug, test failure, or unexpected behavior, before proposing fixes. User reports error, crash, regression, test failure, performance issue, build failure, integration issue.
  This applies to test failures, production bugs, unexpected behavior, performance problems, build failures, and integration issues. Find root cause first - symptom fixes are failure.
  DO NOT TRIGGER when: issue is purely a design question, user is asking for new features, or root cause has already been confirmed.
description_zh: "系统化调试 — 在提出修复之前找到问题根因，而非修补表面症状。适用于任何 bug、测试失败或异常行为。"
description_en: "Systematic debugging — find root cause before proposing fixes. Use for any bug, test failure, or unexpected behavior."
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
      - bug
      - 异常
      - 报错
      - 调试
      - 排查
      - 崩溃
      - test failure
      - 测试失败
      - unexpected behavior
      - regression
      - 性能问题
      - build failure
      - 构建失败
    context: codebase
---

# Systematic Debugging

## Overview

Random fixes waste time and create new bugs. Quick patches mask underlying issues.

**Core principle:** ALWAYS find root cause before attempting fixes. Symptom fixes are failure.

**Violating the letter of this process is violating the spirit of debugging.**

## The Iron Law

```
NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST
```

If Phase 1 has not been completed, fixes cannot be proposed.

## When to Use

Use for ANY technical issue:
- Test failures
- Bugs in production
- Unexpected behavior
- Performance problems
- Build failures
- Integration issues

**Use ESPECIALLY when:**
- Under time pressure (emergencies make guessing tempting)
- "Just one quick fix" seems obvious
- Multiple fixes have already been tried
- Previous fix didn't work
- The issue is not fully understood

## The Four Phases

Complete each phase before proceeding to the next.

### Phase 1: Root Cause Investigation

**BEFORE attempting ANY fix:**

1. **Read Error Messages Carefully** — Use reading and search tools. Don't skip past errors or warnings. Read stack traces completely. Note line numbers, file paths, error codes.

2. **Reproduce Consistently** — Use commands to trigger it reliably. If not reproducible → gather more data, don't guess.

3. **Check Recent Changes** — Use git diff, git log, recent commits. Check new dependencies, config changes, environmental differences.

4. **Gather Evidence in Multi-Component Systems** — For each component boundary: log what enters, log what exits. Use commands to run diagnostic checks.

5. **Trace Data Flow** — Where does bad value originate? What called this with bad value? Keep tracing up until the source is found. Fix at source, not at symptom.

See `root-cause-tracing.md` in this directory for the complete backward tracing technique.

### Phase 2: Pattern Analysis

**Find the pattern before fixing:**

1. **Find Working Examples** — Use search to locate similar working code in same codebase
2. **Compare Against References** — Read reference implementation completely
3. **Identify Differences** — What's different between working and broken? List every difference
4. **Understand Dependencies** — What other components does this need?

### Phase 3: Hypothesis and Testing

**Scientific method:**

1. **Form Single Hypothesis** — State clearly: "I think X is the root cause because Y"
2. **Test Minimally** — Make the SMALLEST possible change. One variable at a time.
3. **Verify Before Continuing** — Did it work? Yes → Phase 4. No → Form NEW hypothesis.
4. **When Unknown** — Say "I don't understand X", don't pretend to know.

### Phase 4: Implementation

**Fix the root cause, not the symptom:**

1. **Create Failing Test Case** — Use test-driven-development skill for proper failing tests
2. **Implement Single Fix** — Address root cause. ONE change at a time. No "while I'm here" improvements.
3. **Verify Fix** — Test passes? No other tests broken? Issue actually resolved?
4. **If Fix Doesn't Work** — STOP. If < 3 attempts: Return to Phase 1. **If >= 3: Question the architecture.** 3+ failed fixes = architectural problem, not a bug.

## Red Flags - STOP and Follow Process

If catching yourself think:
- "Quick fix for now, investigate later"
- "Just try changing X and see if it works"
- "Add multiple changes, run tests"
- "Skip the test, I'll manually verify"
- "It's probably X, let me fix that"
- "I don't fully understand but this might work"
- Proposing solutions before tracing data flow
- "One more fix attempt" (when already tried 2+)

**ALL of these mean: STOP. Return to Phase 1.**

**If 3+ fixes failed:** Question the architecture.

## Common Rationalizations

| Excuse | Reality |
|--------|---------|
| "Issue is simple, don't need process" | Simple issues have root causes too. |
| "Emergency, no time for process" | Systematic debugging is FASTER than guess-and-check. |
| "Just try this first, then investigate" | First fix sets the pattern. Do it right from start. |
| "I'll write test after confirming fix works" | Untested fixes don't stick. Test first. |
| "Multiple fixes at once saves time" | Can't isolate what worked. Causes new bugs. |
| "I see the problem, let me fix it" | Seeing symptoms != understanding root cause. |
| "One more fix attempt" (after 2+ failures) | 3+ failures = architectural problem. |

## Quick Reference

| Phase | Key Activities | Success Criteria |
|-------|---------------|------------------|
| **1. Root Cause** | Read errors, reproduce, check changes, gather evidence | Understand WHAT and WHY |
| **2. Pattern** | Find working examples, compare | Identify differences |
| **3. Hypothesis** | Form theory, test minimally | Confirmed or new hypothesis |
| **4. Implementation** | Create test, fix, verify | Bug resolved, tests pass |

## Supporting Techniques

These techniques are part of systematic debugging and available in this skill directory:

- **`root-cause-tracing.md`** — Trace bugs backward through call stack to find original trigger
- **`defense-in-depth.md`** — Add validation at multiple layers after finding root cause
- **`condition-based-waiting.md`** — Replace arbitrary timeouts with condition polling

## Related Skills

- **test-driven-development** — For creating failing test case (Phase 4, Step 1)
- **verification-before-completion** — Verify fix worked before claiming success
- **using-git-worktrees** — Isolate debugging in a separate workspace
- **subagent-driven-development** — Parallel investigation for complex multi-system bugs
