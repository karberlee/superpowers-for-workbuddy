---
name: executing-plans
description: Use when there is a written implementation plan to execute in a separate session with review checkpoints. Executes plan tasks inline sequentially, with verification at each step.
---

# Executing Plans

## Overview

Load plan, review critically, execute all tasks, report when complete.

**Announce at start:** "I'm using the executing-plans skill to implement this plan."

**Note:** If CodeBuddy's `Task` tool with subagents is available, subagent-driven-development is preferred for better quality. This skill is the fallback for inline sequential execution.

## The Process

### Step 1: Load and Review Plan
1. Read plan file using `read_file`
2. Review critically - identify any questions or concerns about the plan
3. If concerns: Raise them with the human partner before starting
4. If no concerns: Create todos for the plan items and proceed

### Step 2: Execute Tasks

For each task:
1. Mark as in_progress
2. Follow each step exactly (plan has bite-sized steps)
3. Run verifications as specified using `execute_command`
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

## CodeBuddy Tools for Plan Execution

- `read_file` — Read plan file, check existing code
- `write_to_file` / `replace_in_file` — Implement code changes
- `execute_command` — Run tests, git commands, verifications
- `search_content` — Find references in codebase
- `list_dir` — Explore project structure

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
