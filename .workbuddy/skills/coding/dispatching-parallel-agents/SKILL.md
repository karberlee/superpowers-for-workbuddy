---
name: dispatching-parallel-agents
version: 1.0.0
description: |
  TRIGGER when: facing 2+ independent tasks that can be worked on without shared state or sequential dependencies. Multiple unrelated bugs, different subsystems broken independently, parallelizable work. User says "fix all these tests", "all these bugs at once", "parallel", "同时", "并行".
  Dispatches one agent per independent problem domain to work concurrently.
  DO NOT TRIGGER when: failures are related (fix one might fix others), need to understand full system state, agents would interfere with each other.
description_zh: "并行Agent分派 — 每个独立问题域派发一个Agent并发工作，用于修复多个不相关的测试失败或子系统问题"
description_en: "Dispatching parallel agents — one agent per independent problem domain working concurrently"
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

# Dispatching Parallel Agents

## Overview

When there are multiple unrelated failures (different test files, different subsystems, different bugs), investigating them sequentially wastes time. Each investigation is independent and can happen in parallel.

**Core principle:** Dispatch one agent per independent problem domain. Let them work concurrently.

## When to Use

**Use when:**
- 3+ test files failing with different root causes
- Multiple subsystems broken independently
- Each problem can be understood without context from others
- No shared state between investigations

**Don't use when:**
- Failures are related (fix one might fix others)
- Need to understand full system state
- Agents would interfere with each other

## The Pattern

### 1. Identify Independent Domains

Group failures by what's broken. Each domain must be independent.

### 2. Create Focused Agent Tasks

Each agent gets:
- **Specific scope:** One test file or subsystem
- **Clear goal:** Specific outcome expected
- **Constraints:** Don't change other code
- **Expected output:** Summary of findings and changes

### 3. Dispatch in Parallel

Issue multiple tasks simultaneously so all agents work concurrently:

```
Agent 1: "Fix agent-tool-abort.test.ts failures"
Agent 2: "Fix batch-completion-behavior.test.ts failures"  
Agent 3: "Fix tool-approval-race-conditions.test.ts failures"
# All three run concurrently.
```

### 4. Review and Integrate

When agents return:
- Read each summary
- Verify fixes don't conflict
- Run full test suite
- Integrate all changes

## Agent Prompt Structure

Good agent prompts are:
1. **Focused** - One clear problem domain
2. **Self-contained** - All context needed to understand the problem
3. **Specific about output** - What should the agent return?

```markdown
Fix the 3 failing tests in src/agents/agent-tool-abort.test.ts:

1. "should abort tool with partial output capture" - expects 'interrupted at' in message
2. "should handle mixed completed and aborted tools" - fast tool aborted instead of completed
3. "should properly track pendingToolCount" - expects 3 results but gets 0

These are timing/race condition issues. Your task:

1. Read the test file and understand what each test verifies
2. Identify root cause - timing issues or actual bugs?
3. Fix by:
   - Replacing arbitrary timeouts with event-based waiting
   - Fixing bugs in abort implementation if found
   - Adjusting test expectations if testing changed behavior

Do NOT just increase timeouts - find the real issue.

Return: Summary of what you found and what you fixed.
```

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| **Too broad:** "Fix all the tests" | **Specific:** "Fix agent-tool-abort.test.ts" |
| **No context:** "Fix the race condition" | **Context:** Paste the error messages and test names |
| **No constraints:** Agent might refactor everything | **Constraints:** "Do NOT change production code" |
| **Vague output:** "Fix it" | **Specific:** "Return summary of root cause and changes" |

## Verification

After agents return:
1. **Review each summary** - Understand what changed
2. **Check for conflicts** - Did agents edit same code?
3. **Run full suite** - Verify all fixes work together
4. **Spot check** - Agents can make systematic errors
