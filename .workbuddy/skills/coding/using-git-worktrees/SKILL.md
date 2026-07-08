---
name: using-git-worktrees
description: Use when starting feature work that needs isolation from current workspace or before executing implementation plans. Ensures an isolated workspace exists via git worktree. Checks for existing isolation first, then creates if needed.
category: coding
triggers:
  - keywords:
      - worktree
      - 分支开发
      - 隔离开发
      - new feature
      - 新功能
      - start feature
      - 开始开发
    context: codebase
---

# Using Git Worktrees

> **TRIGGER**: Starting isolated feature work or executing implementation plans.
> **PRINCIPLE**: Always work in an isolated workspace. Never develop on main.

## Goal

Ensure every development task has an isolated git worktree workspace, preventing conflicts between concurrent work streams.

## Why Worktrees?

Git worktrees allow you to have multiple branches checked out simultaneously in separate directories. Benefits:
- Work on multiple features in parallel without stashing
- Each feature has its own build artifacts (node_modules, etc.)
- Quick context switches between tasks
- Clean isolation for testing changes independently

## Process

### Step 1: Check for Existing Isolation
- Check if the current workspace is already in a worktree or feature branch
- If yes and suitable for the task, use it
- If no, proceed to create isolation

### Step 2: Create Worktree (if needed)
```bash
# Create a new worktree for the feature
git worktree add -b <feature-branch> ../<feature-name> <base-branch>

# Example:
git worktree add -b feature/user-auth ../user-auth main
```

### Step 3: Navigate to the Worktree and Set Up
```bash
cd ../<feature-name>
# Install dependencies, set up environment
npm install  # or equivalent
```

### Worktree Management Commands

```bash
# List all worktrees
git worktree list

# Remove a worktree (after branch is merged/deleted)
git worktree remove ../<feature-name>

# Prune stale worktree references
git worktree prune
```

## Worktree Naming Convention

- Use descriptive kebab-case names: `feature-<description>`, `fix-<bug-id>`, `refactor-<module>`
- Keep the worktree directory alongside the main repo (not inside it)
- The directory name should match the branch name

## Cleanup

When development is complete (after merging via `finishing-a-development-branch`):
```bash
git worktree remove ../<feature-name>
# Or if the directory was manually deleted:
git worktree prune
```

## Related Skills
- After isolation: use `subagent-driven-development` or `executing-plans`
- After development: `finishing-a-development-branch` for merge/PR decisions
- For branch completion: `verification-before-completion` before merging
