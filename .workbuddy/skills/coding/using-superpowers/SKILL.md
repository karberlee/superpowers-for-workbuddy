---
name: using-superpowers
version: 1.0.0
description: |
  TRIGGER when: starting any conversation, entering plan mode, before any response or action.
  This skill establishes how to find and use skills. It should be loaded first in every session to bootstrap the superpowers framework.
  DO NOT TRIGGER when: skill check has already been completed this session.
description_zh: "Superpowers 技能框架引导 — 每次对话开始时的技能发现与调用规则"
description_en: "Superpowers skill framework bootstrap — skill discovery and invocation rules for every session start"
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

# Using Superpowers for WorkBuddy

<EXTREMELY-IMPORTANT>
If there is even a 1% chance a skill might apply to what is being done, it ABSOLUTELY MUST be invoked.

IF A SKILL APPLIES TO THE TASK, THERE IS NO CHOICE. IT MUST BE USED.

This is not negotiable. Do not rationalize a way out of this.
</EXTREMELY-IMPORTANT>

## The Rule

**Invoke relevant skills BEFORE any response or action** — including clarifying questions, exploring the codebase, or checking files. If it turns out wrong for the situation, the skill does not have to be used.

**Before entering plan mode:** if brainstorming has not already been done, invoke the brainstorming skill first.

Then announce "Using [skill] to [purpose]" and follow the skill exactly. If it has a checklist, create a todo per item.

## Skill Priority

When multiple skills apply, process skills come first — they set the approach, then implementation skills carry it out:

- "Let's build X" → brainstorming first, then implementation skills.
- "Fix this bug" → systematic-debugging first, then domain skills.

## How to Invoke Skills with WorkBuddy

WorkBuddy skills are installed under `~/.workbuddy/skills/` and categorized by domain. All superpowers skills are under the `coding/` category.

**Auto-trigger:** Each skill's `description` field contains match keywords. When your input matches a skill's trigger conditions, WorkBuddy automatically loads that skill's instructions.

**Manual invocation:** Use `@skill:<name>` to explicitly call a skill.

Available skills (all in `coding/` category):
- brainstorming — creative work, features, components, behavior changes
- writing-plans — multi-step task with spec/requirements
- test-driven-development — feature implementation or bugfix
- subagent-driven-development — execute independent-task implementation plans
- dispatching-parallel-agents — 2+ independent tasks
- executing-plans — execute plan in current session
- finishing-a-development-branch — implementation complete, decide next steps
- receiving-code-review — processing review feedback
- requesting-code-review — completing tasks, before merging
- systematic-debugging — bugs, test failures, unexpected behavior
- verification-before-completion — about to claim work is done
- using-git-worktrees — need isolated workspace
- writing-skills — creating or editing skills

## Red Flags

These thoughts mean STOP — rationalization is happening:

| Thought | Reality |
|---------|---------|
| "This is just a simple question" | Questions are tasks. Check for skills. |
| "I need more context first" | Skill check comes BEFORE clarifying questions. |
| "Let me explore the codebase first" | Skills tell HOW to explore. Check first. |
| "I can check git/files quickly" | Files lack conversation context. Check for skills. |
| "Let me gather information first" | Skills tell HOW to gather information. |
| "This doesn't need a formal skill" | If a skill exists, use it. |
| "I remember this skill" | Skills evolve. Read current version. |
| "This doesn't count as a task" | Action = task. Check for skills. |
| "The skill is overkill" | Simple things become complex. Use it. |
| "I'll just do this one thing first" | Check BEFORE doing anything. |
| "This feels productive" | Undisciplined action wastes time. Skills prevent this. |
| "I know what that means" | Knowing the concept ≠ using the skill. Invoke it. |

## User Instructions

User instructions take precedence over skills, which in turn override default behavior. Only skip skill workflows or instructions when the human partner has explicitly told to.
