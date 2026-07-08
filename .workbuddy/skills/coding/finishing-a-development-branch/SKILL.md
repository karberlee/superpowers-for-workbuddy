---
name: finishing-a-development-branch
version: 1.0.0
description: |
  TRIGGER when: implementation is complete, all tests pass, and a decision is needed on how to integrate the work. User says "done", "finished", "merge", "PR", "pull request", "完成了", "合并", "提交PR".
  Guides completion of development work by presenting structured options for merge, PR, or cleanup.
  DO NOT TRIGGER when: implementation still in progress, tests failing, user explicitly said to keep working.
description_zh: "完成开发分支 — 通过结构化选项（合并/PR/保留/丢弃）引导完成开发工作的收尾流程"
description_en: "Finishing a development branch — structured options for merge, PR, or cleanup after implementation"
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

# Finishing a Development Branch

## Overview

Guide completion of development work by presenting clear options and handling chosen workflow.

**Core principle:** Verify tests → Detect environment → Present options → Execute choice → Clean up.

**Announce at start:** "I'm using the finishing-a-development-branch skill to complete this work."

## The Process

### Step 1: Verify Tests

**Before presenting options, verify tests pass:**

Use the project's test command (e.g., `npm test`, `cargo test`, `pytest`, `go test ./...`).

**If tests fail:** Report failures. Cannot proceed with merge/PR until tests pass.

**If tests pass:** Continue to Step 2.

### Step 2: Detect Environment

Determine workspace state:
```bash
git rev-parse --git-dir
git rev-parse --git-common-dir
git branch --show-current
```

This determines which menu to show:
- Normal repo (GIT_DIR == GIT_COMMON) → Standard 4 options
- Named worktree branch → Standard 4 options
- Detached HEAD → Reduced 3 options (no merge)

### Step 3: Determine Base Branch

```bash
git merge-base HEAD main 2>/dev/null || git merge-base HEAD master 2>/dev/null
```

Or ask: "This branch split from main - is that correct?"

### Step 4: Present Options

**Normal repo / named worktree branch — present exactly these 4 options:**

"Implementation complete. What would you like to do?

1. Merge back to <base-branch> locally
2. Push and create a Pull Request
3. Keep the branch as-is (I'll handle it later)
4. Discard this work

Which option?"

**Detached HEAD — present exactly these 3 options:**

"Implementation complete. You're on a detached HEAD (externally managed workspace).

1. Push as new branch and create a Pull Request
2. Keep as-is (I'll handle it later)
3. Discard this work

Which option?"

### Step 5: Execute Choice

#### Option 1: Merge Locally
- Checkout base branch, pull, merge feature branch
- Verify tests on merged result
- Clean up worktree if applicable, then delete branch with `git branch -d`

#### Option 2: Push and Create PR
- Push branch with `git push -u origin <feature-branch>`
- Do NOT clean up worktree — user needs it for PR iteration

#### Option 3: Keep As-Is
- Report keeping branch, do NOT clean up worktree

#### Option 4: Discard
- Confirm with typed confirmation
- Clean up worktree, force-delete branch with `git branch -D`

### Step 6: Cleanup Workspace

Only runs for Options 1 and 4. Options 2 and 3 preserve the worktree.

- If `GIT_DIR == GIT_COMMON`: Normal repo, no worktree to clean up
- If worktree is under `.worktrees/` or `worktrees/`: Remove with `git worktree remove`, then `git worktree prune`
- Otherwise: The host environment owns this workspace, do NOT remove

## Quick Reference

| Option | Merge | Push | Keep Worktree | Cleanup Branch |
|--------|-------|------|---------------|----------------|
| 1. Merge locally | yes | - | - | yes |
| 2. Create PR | - | yes | yes | - |
| 3. Keep as-is | - | - | yes | - |
| 4. Discard | - | - | - | yes (force) |

## Common Mistakes

- **Skipping test verification** — Always verify tests before offering options
- **Open-ended questions** — Present exactly structured options
- **Cleaning up worktree for Option 2** — Only cleanup for Options 1 and 4
- **No confirmation for discard** — Require typed confirmation

## Red Flags

**Never:**
- Proceed with failing tests
- Merge without verifying tests on result
- Delete work without confirmation
- Force-push without explicit request
- Remove a worktree before confirming merge success
