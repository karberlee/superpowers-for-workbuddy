# Superpowers for WorkBuddy

[English](./README.md)

[Superpowers](https://github.com/obra/superpowers) 是一套面向 AI 编程助手的完整软件开发方法论，由 [obra](https://github.com/obra) 创建。它将软件开发流程拆解为一系列可组合的技能（Skills），从需求澄清、方案设计、TDD 开发到代码审查和验证，覆盖完整开发周期。

这是 Superpowers 的 **CodeBuddy / WorkBuddy 移植版**，已移除 Claude Code、Cursor、Codex、Pi 等平台专属文件，仅保留经过适配的技能内容，分别放置在 `.codebuddy` 和 `.workbuddy` 目录中。

---

## 项目结构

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

## 技能列表

| 技能 | 用途 | 触发方式 |
|------|------|----------|
| **brainstorming** | 编码前的需求澄清与方案讨论 | 自动触发 |
| **writing-plans** | 将设计方案转化为可执行的实现计划 | brainstorming 之后 |
| **executing-plans** | 按计划逐步执行开发任务 | writing-plans 之后 |
| **subagent-driven-development** | 将独立任务分派给子 Agent 并行执行 | 与 executing-plans 组合使用 |
| **dispatching-parallel-agents** | 无依赖的独立任务并行分派 | 检测到多个独立任务 |
| **test-driven-development** | 强制红-绿-重构 TDD 循环，先写测试再写实现 | 编写功能代码时 |
| **systematic-debugging** | 结构化调试：根因追踪、深度防御、条件等待 | 遇到 bug 或测试失败 |
| **requesting-code-review** | 完成后派发子 Agent 代码审查 | 完成任务/特性/合并前 |
| **receiving-code-review** | 处理审查反馈，质疑不合理建议 | 收到审查意见后 |
| **verification-before-completion** | 声称完成前强制执行验证命令 | 即将宣告任务完成时 |
| **finishing-a-development-branch** | 决定如何集成（合并/变基/清理） | 所有测试通过后 |
| **using-git-worktrees** | 为特性开发创建隔离的 Git 工作树 | 需要隔离的工作空间 |
| **using-superpowers** | 引导 Agent 发现和使用所有技能 | 会话开始时 |
| **writing-skills** | 创建和修改技能的元技能 | 创建/编辑技能时 |

---

## 使用方法

### CodeBuddy

将 `.codebuddy/skills/` 目录复制到项目：

```bash
cp -r superpowers-for-workbuddy/.codebuddy/skills/* 你的项目/.codebuddy/skills/
```

如需全局使用，复制到 `~/.codebuddy/skills/`。

### WorkBuddy

将 `.workbuddy/skills/` 目录复制到项目：

```bash
cp -r superpowers-for-workbuddy/.workbuddy/skills/* 你的项目/.workbuddy/skills/
```

全局使用则复制到 `~/.workbuddy/skills/`。

### 安装后

无需额外配置。Agent 启动时自动发现技能，在合适的场景下自动触发。也可在对话中直接引用技能名称手动激活。

---

## 与原始 Superpowers 的差异

| 项目 | 原始 Superpowers | 本移植版 |
|------|-----------------|----------|
| 支持平台 | Claude Code / Cursor / Codex / Pi / Kimi / Antigravity 等 10+ | CodeBuddy + WorkBuddy |
| 平台插件 | 包含各平台 marketplace 配置 | 已移除，仅保留技能文件 |
| 可视化伴侣 | brainstorming 含浏览器可视化 | 已移除（平台不支持） |
| Skills 内容 | 通用引用多个平台工具名 | 已适配 CodeBuddy/WorkBuddy 工具名 |
| 平台参考文档 | codex-tools / pi-tools / antigravity 等 | 已移除 |

核心方法论和技能触发逻辑与原版完全一致。

---

## 许可

本项目基于原始 [Superpowers](https://github.com/obra/superpowers) 项目改制，原始版权归原作者所有。沿用原项目的 [LICENSE](./LICENSE) 许可。

---

## 致谢

感谢 [obra](https://github.com/obra) 和 Superpowers 社区创造并维护这套卓越的开发方法论。
