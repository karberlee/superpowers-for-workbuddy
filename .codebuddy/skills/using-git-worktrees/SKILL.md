---
name: using-git-worktrees
description: Use when starting feature work that needs isolation from current workspace or before executing implementation plans. Ensures an isolated workspace exists via git worktree. Checks for existing isolation first, then creates if needed.
---

# Using Git Worktrees

## Overview

Ensure work happens in an isolated workspace. Detect existing isolation first, then create a worktree if needed.

**Core principle:** Detect existing isolation first. Then create only if needed.

**Announce at start:** "I'm using the using-git-worktrees skill to set up an isolated workspace."

## Step 0: Detect Existing Isolation

**Before creating anything, check if already in an isolated workspace.**

Use `execute_command`:
```bash
GIT_DIR=$(cd "$(git rev-parse --git-dir)" 2>/dev/null && pwd -P)
GIT_COMMON=$(cd "$(git rev-parse --git-common-dir)" 2>/dev/null && pwd -P)
BRANCH=$(git branch --show-current)
```

**Submodule guard:** `GIT_DIR != GIT_COMMON` is also true inside git submodules. Verify:
```bash
git rev-parse --show-superproject-working-tree 2>/dev/null
```

**If `GIT_DIR != GIT_COMMON` (and not a submodule):** Already in a linked worktree. Skip to Step 2.

**If `GIT_DIR == GIT_COMMON` (or in a submodule):** Normal repo checkout. Proceed to Step 1.

## Step 1: Create Isolated Workspace

### 1a. Native Worktree Tools (preferred - if available)

If the platform provides native worktree tools, use them. Only fall back to manual git worktree if no native tool is available.

### 1b. Git Worktree Fallback

**Directory Selection (priority order):**
1. User instructions (check for declared preference)
2. Existing project-local worktree directory (`ls -d .worktrees`, `ls -d worktrees`)
3. Default: `.worktrees/` at project root

**Safety Verification:**
```bash
git check-ignore -q .worktrees 2>/dev/null
```
If NOT ignored: Add to .gitignore, commit, then proceed.

**Create the Worktree:**
```bash
path="$LOCATION/$BRANCH_NAME"
git worktree add "$path" -b "$BRANCH_NAME"
cd "$path"
```

## Step 2: Project Setup

Auto-detect and run appropriate setup using `execute_command`:
```bash
# Node.js
if [ -f package.json ]; then npm install; fi

# Rust
if [ -f Cargo.toml ]; then cargo build; fi

# Python
if [ -f requirements.txt ]; then pip install -r requirements.txt; fi
if [ -f pyproject.toml ]; then poetry install; fi

# Go
if [ -f go.mod ]; then go mod download; fi
```

## Step 3: Verify Clean Baseline

Run tests to ensure workspace starts clean:
```bash
npm test / cargo test / pytest / go test ./...
```

**If tests fail:** Report failures, ask whether to proceed or investigate.
**If tests pass:** Report ready.

## Quick Reference

| Situation | Action |
|-----------|--------|
| Already in linked worktree | Skip creation |
| In a submodule | Treat as normal repo |
| Native worktree tool available | Use it |
| No native tool | Git worktree fallback |
| `.worktrees/` exists | Use it (verify ignored) |
| `worktrees/` exists | Use it (verify ignored) |
| Both exist | Use `.worktrees/` |
| Permission error on create | Sandbox fallback, work in place |
| Tests fail during baseline | Report failures + ask |

## Common Mistakes

- **Fighting the harness** — Detect existing isolation first
- **Skipping detection** — Always run Step 0 before creating anything
- **Skipping ignore verification** — Worktree contents can get tracked
- **Proceeding with failing tests** — Can't distinguish new bugs from pre-existing

## Red Flags

**Never:**
- Create a worktree when Step 0 detects existing isolation
- Skip Step 1a by jumping straight to git commands
- Create worktree without verifying it's ignored
- Skip baseline test verification
- Proceed with failing tests without asking

**Always:**
- Run Step 0 detection first
- Prefer native tools over git fallback
- Follow directory priority
- Verify directory is ignored
- Run project setup
- Verify clean test baseline
