---
name: subagent-driven-development
description: Use when executing implementation plans with independent tasks in the current session. Dispatches one fresh subagent per task with isolated context, followed by two-stage review (spec compliance + code quality), and a final whole-branch review.
---

# Subagent-Driven Development

## Overview

Execute plan by dispatching a fresh implementer subagent per task using CodeBuddy's `Task` tool, a task review (spec compliance + code quality) after each, and a broad whole-branch review at the end.

**Why subagents:** Tasks are delegated to specialized agents with isolated context via the `Task` tool. By precisely crafting their instructions and context, they stay focused and succeed at their task. They should never inherit the session's context or history — construct exactly what they need. This also preserves the main context for coordination work.

**Core principle:** Fresh subagent per task + task review (spec + quality) + broad final review = high quality, fast iteration

**Narration:** Between tool calls, narrate at most one short line.

**Continuous execution:** Do not pause to check in with the human partner between tasks. Execute all tasks from the plan without stopping. The only reasons to stop are: BLOCKED status that cannot be resolved, ambiguity that genuinely prevents progress, or all tasks complete.

## When to Use

- Have an implementation plan with mostly independent tasks
- Want to stay in current session (vs. parallel session)
- Tasks can be dispatched one at a time (not parallel due to dependencies)

**vs. Executing Plans:**
- Same session (no context switch)
- Fresh subagent per task (no context pollution)
- Review after each task, broad review at the end
- Faster iteration (no human-in-loop between tasks)

## The Process

### Per Task Flow:
1. Dispatch implementer subagent via `Task` tool with `subagent_name: "code-explorer"` and the task brief
2. Implementer asks questions → Answer clearly
3. Implementer implements, tests, commits, self-reviews
4. Generate diff review package → Dispatch task reviewer subagent
5. Task reviewer reports spec compliance and quality
6. If issues: dispatch fix subagent → re-review
7. Mark task complete

### After All Tasks:
- Dispatch final code reviewer subagent
- Use finishing-a-development-branch skill

## Dispatching Subagents with CodeBuddy

Use the `Task` tool to dispatch subagents:

```
Task tool parameters:
- subagent_name: "code-explorer" (for code exploration/implementation tasks)
- description: short description of the task
- prompt: detailed task instructions including context, requirements, and expected output
```

For implementation tasks, the prompt should include:
1. One line on where this task fits in the project
2. The task brief path (requirements with exact values)
3. Interfaces and decisions from earlier tasks
4. Report file path and contract

## Model Selection

Use the least powerful model that can handle each role to conserve cost and increase speed.

**Task complexity signals:**
- Touches 1-2 files with a complete spec → cheap/fast model
- Touches multiple files with integration concerns → standard model
- Requires design judgment or broad codebase understanding → most capable model

## Handling Implementer Status

- **DONE:** Generate review package, dispatch task reviewer
- **DONE_WITH_CONCERNS:** Read concerns, address if about correctness, proceed if observations
- **NEEDS_CONTEXT:** Provide missing context, re-dispatch
- **BLOCKED:** Assess, provide more context, try more capable model, break task smaller, or escalate to human

## Prompt Templates

For task briefs, the review package, and the implementer contract, use the scripts and templates from the original superpowers installation at `superpowers/skills/subagent-driven-development/`.

## Red Flags

**Never:**
- Start implementation on main/master branch without explicit user consent
- Skip task review
- Proceed with unfixed Critical/Important issues
- Dispatch multiple implementation subagents in parallel (conflicts)
- Skip scene-setting context (subagent needs to understand where task fits)
- Ignore subagent questions
- Accept "close enough" on spec compliance
- Skip review loops (reviewer found issues = implementer fixes = review again)
- Tell a reviewer what not to flag

**If subagent asks questions:** Answer clearly and completely.
**If reviewer finds issues:** Fix, then re-review until approved.

## Integration

**Required workflow skills:**
- using-git-worktrees — Ensures isolated workspace
- writing-plans — Creates the plan this skill executes
- requesting-code-review — Code review template for final review
- finishing-a-development-branch — Complete development after all tasks

**Subagents should use:**
- test-driven-development — Subagents follow TDD for each task

**Alternative workflow:**
- executing-plans — Use for parallel session instead of same-session execution
