---
name: using-superpowers
description: Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions. This skill should be loaded first in every session to bootstrap the superpowers framework.
---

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

## How to Invoke Skills with CodeBuddy

In CodeBuddy, skills are invoked using the `Skill` tool with the skill name. All superpowers skills are available under the `.codebuddy/skills/` directory.

Available skills:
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

User instructions (CLAUDE.md, AGENTS.md, direct requests) take precedence over skills, which in turn override default behavior. Only skip skill workflows or instructions when the human partner has explicitly told to.
