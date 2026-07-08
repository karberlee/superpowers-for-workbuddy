---
name: subagent-driven-development
version: 1.0.0
description: |
  TRIGGER when: executing implementation plans with independent tasks, want fresh agent per task with review, implementing multi-task plan. User says "execute plan", "implement the plan", "run plan", "subagent", "agent per task", "执行计划", "分任务实现".
  Dispatches one fresh agent per task with isolated context, followed by two-stage review (spec compliance + code quality), and a final whole-branch review.
  DO NOT TRIGGER when: single file change, no plan exists, tasks have strong sequential dependencies.
description_zh: "子Agent驱动开发 — 每个任务派发一个独立Agent，两阶段审查（规格合规+代码质量），最终全分支审查"
description_en: "Subagent-Driven Development — one fresh agent per task, two-stage review (spec compliance + code quality), final whole-branch review"
license: MIT
allowed-tools:
  - Read
  - Write
  - Bash
metadata:
  category: coding
  author: "superpowers"
agent_created: true
---

# Subagent-Driven Development

## Overview

Execute plan by dispatching a fresh agent per task, a task review (spec compliance + code quality) after each, and a broad whole-branch review at the end.

**Why agents:** Tasks are delegated to specialized agents with isolated context. By precisely crafting their instructions and context, they stay focused and succeed at their task. They should never inherit the session's context or history — construct exactly what they need.

**Core principle:** Fresh agent per task + task review (spec + quality) + broad final review = high quality, fast iteration.

**Narration:** Between tool calls, narrate at most one short line.

**Continuous execution:** Do not pause to check in with the human partner between tasks. Execute all tasks from the plan without stopping. The only reasons to stop are: BLOCKED status that cannot be resolved, ambiguity that genuinely prevents progress, or all tasks complete.

## When to Use

- Have an implementation plan with mostly independent tasks
- Want to stay in current session (vs. parallel session)
- Tasks can be dispatched one at a time (not parallel due to dependencies)

## The Process

### Per Task Flow:
1. Dispatch agent with task brief containing all needed context
2. Agent asks questions → Answer clearly
3. Agent implements, tests, commits, self-reviews
4. Generate diff review package → Dispatch task reviewer agent
5. Task reviewer reports spec compliance and quality
6. If issues: dispatch fix agent → re-review
7. Mark task complete

### After All Tasks:
- Dispatch final code reviewer agent
- Use finishing-a-development-branch skill

## Handling Agent Status

- **DONE:** Generate review package, dispatch task reviewer
- **DONE_WITH_CONCERNS:** Read concerns, address if about correctness, proceed if observations
- **NEEDS_CONTEXT:** Provide missing context, re-dispatch
- **BLOCKED:** Assess, provide more context, try more capable model, break task smaller, or escalate to human

## Red Flags

**Never:**
- Start implementation on main/master branch without explicit user consent
- Skip task review
- Proceed with unfixed Critical/Important issues
- Dispatch multiple implementation agents in parallel (conflicts)
- Skip scene-setting context (agent needs to understand where task fits)
- Ignore agent questions
- Accept "close enough" on spec compliance
- Skip review loops (reviewer found issues = implementer fixes = review again)
- Tell a reviewer what not to flag

**If agent asks questions:** Answer clearly and completely.
**If reviewer finds issues:** Fix, then re-review until approved.

## Integration

**Required workflow skills:**
- using-git-worktrees — Ensures isolated workspace
- writing-plans — Creates the plan this skill executes
- requesting-code-review — Code review template for final review
- finishing-a-development-branch — Complete development after all tasks

**Agents should use:**
- test-driven-development — Agents follow TDD for each task

**Alternative workflow:**
- executing-plans — Use for parallel session instead of same-session execution
