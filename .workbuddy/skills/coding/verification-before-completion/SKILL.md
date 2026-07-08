---
name: verification-before-completion
description: Use when about to claim work is complete, fixed, or passing, before committing or creating PRs. Requires running verification commands and confirming output before making any success claims.
category: coding
triggers:
  - keywords:
      - 完成
      - 搞定
      - 修好
      - done
      - fixed
      - ready
      - complete
      - finished
      - 提交
      - commit
      - merge
      - PR
    context: codebase
---

# Verification Before Completion

> **TRIGGER**: Any claim of "done", "fixed", "ready", or "complete".
> **PRINCIPLE**: Evidence before assertions — always.

## Goal

No task is complete until verified. Never announce "done" without running the actual verification commands and seeing their output.

## The Verification Gate

Before claiming ANY work is complete:

### 1. Run Relevant Tests
- Execute the test suite or specific tests related to the change
- Must see **PASS** output, not assume it
- On failure: return to debugging, do not announce completion

### 2. Check for Regressions
- Run broader test suite if available
- Visual verification for UI changes
- Manual smoke test of affected flows

### 3. Lint & Type Check
- Run linter on changed files
- Type-check if using TypeScript
- No new warnings introduced

### 4. Self-Review
- Review the diff: is anything unrelated changed?
- Are there leftover debug prints or console.log?
- Are edge cases handled?

### 5. Evidence Collection
- Compile the verification output (test results, lint results)
- Present this evidence in your completion announcement
- Format: "Verified: tests pass (X/Y), lint clean, type-check passes"

## Anti-Patterns (DO NOT DO)

- ❌ "Should be working now" — without running tests
- ❌ "Tests probably pass" — run them
- ❌ "Minor change, no need to test" — every change needs verification
- ❌ Skipping verification because "the IDE shows no errors"

## Verification Command Templates

Based on project type:
- **Node/TypeScript**: `npm test && npm run lint && npx tsc --noEmit`
- **Python**: `pytest && ruff check . && mypy .`
- **Go**: `go test ./... && go vet ./...`
- **Rust**: `cargo test && cargo clippy`

## Related Skills
- On verification failure: use `systematic-debugging`
- After verification: use `finishing-a-development-branch`
- For test writing: use `test-driven-development`
