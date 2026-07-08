---
name: executing-plans
version: 1.0.0
description: |
  TRIGGER when: there is a written implementation plan to execute in the current session, want inline sequential execution with review checkpoints. User says "execute the plan", "run the plan step by step", "implement inline", "按计划执行", "逐步实现".
  Executes plan tasks inline sequentially, with verification at each step.
  DO NOT TRIGGER when: plan has many independent tasks (use subagent-driven-development instead), no plan file exists.
description_zh: "顺序执行计划 — 在当前会话中按顺序逐任务执行实现计划，每步进行验证"
description_en: "Executing implementation plans inline sequentially with verification at each step"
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

# Executing Plans

## Overview

Load plan, review critically, execute all tasks, report when complete.

**Announce at start:** "I'm using the executing-plans skill to implement this plan."

**Note:** Subagent-driven-development is preferred for better quality when applicable. This skill is the fallback for inline sequential execution.

## The Process

### Step 1: Load and Review Plan
1. Read plan file
2. Review critically - identify any questions or concerns about the plan
3. If concerns: Raise them with the human partner before starting
4. If no concerns: Create todos for the plan items and proceed

### Step 2: Execute Tasks

For each task:
1. Mark as in_progress
2. Follow each step exactly (plan has bite-sized steps)
3. Run verifications as specified
4. Mark as completed

### Step 3: Complete Development

After all tasks complete and verified:
- Announce: "I'm using the finishing-a-development-branch skill to complete this work."
- Use finishing-a-development-branch skill
- Follow that skill to verify tests, present options, execute choice

## When to Stop and Ask for Help

**STOP executing immediately when:**
- Hit a blocker (missing dependency, test fails, instruction unclear)
- Plan has critical gaps preventing starting
- Don't understand an instruction
- Verification fails repeatedly

**Ask for clarification rather than guessing.**

## Remember
- Review plan critically first
- Follow plan steps exactly
- Don't skip verifications
- Reference skills when plan says to
- Stop when blocked, don't guess
- Never start implementation on main/master branch without explicit user consent

## Integration

**Required workflow skills:**
- using-git-worktrees — Ensures isolated workspace
- writing-plans — Creates the plan this skill executes
- finishing-a-development-branch — Complete development after all tasks
