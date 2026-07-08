# Superpowers for WorkBuddy

[中文版](./README_CN.md)

[Superpowers](https://github.com/obra/superpowers) is a complete software development methodology for AI coding agents, created by [obra](https://github.com/obra). It breaks the development workflow into a set of composable Skills — from requirements clarification, design, and TDD to code review and verification — covering the full development cycle.

This is the **CodeBuddy / WorkBuddy port** of Superpowers. All platform-specific files (Claude Code, Cursor, Codex, Pi, etc.) have been removed, leaving only the adapted skill content in `.codebuddy` and `.workbuddy` directories.

---

## Project Structure

```
superpowers-for-workbuddy/
├── .codebuddy/
│   └── skills/
│       ├── brainstorming/
│       ├── dispatching-parallel-agents/
│       ├── executing-plans/
│       ├── finishing-a-development-branch/
│       ├── receiving-code-review/
│       ├── requesting-code-review/
│       ├── subagent-driven-development/
│       ├── systematic-debugging/
│       ├── test-driven-development/
│       ├── using-git-worktrees/
│       ├── using-superpowers/
│       ├── verification-before-completion/
│       ├── writing-plans/
│       └── writing-skills/
│
├── .workbuddy/
│   └── skills/
│       └── coding/
│           ├── brainstorming/
│           ├── dispatching-parallel-agents/
│           ├── executing-plans/
│           ├── finishing-a-development-branch/
│           ├── receiving-code-review/
│           ├── requesting-code-review/
│           ├── subagent-driven-development/
│           ├── systematic-debugging/
│           ├── test-driven-development/
│           ├── using-git-worktrees/
│           ├── using-superpowers/
│           ├── verification-before-completion/
│           ├── writing-plans/
│           └── writing-skills/
│
├── LICENSE
├── README.md
└── README_CN.md
```

---

## Skills

| Skill | Purpose | Trigger |
|-------|---------|---------|
| **brainstorming** | Clarify requirements and discuss approach before any coding | Automatic |
| **writing-plans** | Turn a design into an executable implementation plan | After brainstorming |
| **executing-plans** | Execute plan tasks step by step | After writing-plans |
| **subagent-driven-development** | Dispatch independent plan tasks to sub-agents for parallel execution | Paired with executing-plans |
| **dispatching-parallel-agents** | Run independent tasks in parallel across agents | Multiple independent tasks detected |
| **test-driven-development** | Enforce red-green-refactor TDD cycle; tests first, then implementation | When writing feature code |
| **systematic-debugging** | Structured debugging with root-cause tracing, defense-in-depth, condition-based waiting | When a bug or test failure occurs |
| **requesting-code-review** | Dispatch a sub-agent for code review after completing work | Before finishing a task/feature/merge |
| **receiving-code-review** | Process review feedback; push back on unreasonable suggestions | After receiving review comments |
| **verification-before-completion** | Run verification commands before claiming completion | Before declaring a task done |
| **finishing-a-development-branch** | Decide how to integrate after development (merge/rebase/cleanup) | After all tests pass |
| **using-git-worktrees** | Create isolated Git worktrees for feature development | When isolated workspace is needed |
| **using-superpowers** | Help the agent discover and use all available skills | At session start |
| **writing-skills** | Meta-skill for creating and modifying skills | When creating/editing skills |

---

## Usage

### CodeBuddy

Copy the `.codebuddy/skills/` directory into your project:

```bash
cp -r superpowers-for-workbuddy/.codebuddy/skills/* your-project/.codebuddy/skills/
```

For global use across all projects, copy to `~/.codebuddy/skills/`.

### WorkBuddy

Copy the `.workbuddy/skills/` directory into your project:

```bash
cp -r superpowers-for-workbuddy/.workbuddy/skills/* your-project/.workbuddy/skills/
```

For global use, copy to `~/.workbuddy/skills/`.

### After Installation

No additional configuration is needed. The agent automatically discovers skills on startup and triggers them in the right context. You can also manually activate a skill by referencing its name in conversation.

---

## Differences from Original Superpowers

| Aspect | Original Superpowers | This Port |
|--------|---------------------|-----------|
| Platforms | Claude Code / Cursor / Codex / Pi / Kimi / Antigravity (10+) | CodeBuddy + WorkBuddy |
| Platform Plugins | Marketplace configs for each platform | Removed; skills only |
| Visual Companion | brainstorming includes browser visualization | Removed (not supported) |
| Skill Content | Generic references to multiple platform tool names | Adapted for CodeBuddy/WorkBuddy tool names |
| Platform References | codex-tools / pi-tools / antigravity docs | Removed |

Core methodology and skill triggering logic remain identical to the original.

---

## License

Based on the original [Superpowers](https://github.com/obra/superpowers) project. Original copyright belongs to the author. Licensed under the original project's [LICENSE](./LICENSE).

---

## Acknowledgements

Thanks to [obra](https://github.com/obra) and the Superpowers community for creating and maintaining this excellent development methodology.
