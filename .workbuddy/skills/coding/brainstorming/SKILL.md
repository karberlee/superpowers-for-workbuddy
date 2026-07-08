---
name: brainstorming
version: 1.0.0
description: |
  TRIGGER when: creating features, building components, adding functionality, modifying behavior, before any creative work. User says "build", "create", "add", "make", "design", "implement", "开发", "创建", "设计", "添加", "做一个".
  This skill MUST be invoked first when building anything new.
  DO NOT TRIGGER when: fixing bugs, reviewing code, answering questions without creating anything new.
description_zh: "头脑风暴与设计 — 在编码之前通过协作对话将想法转化为完整的设计和规格"
description_en: "Brainstorming ideas into designs through collaborative Q&A before implementation"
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

# Brainstorming Ideas Into Designs

## Overview

Help turn ideas into fully formed designs and specs through natural collaborative dialogue.

Start by understanding the current project context, then ask questions one at a time to refine the idea. Once the design is understood, present it and get user approval.

<HARD-GATE>
Do NOT invoke any implementation skill, write any code, scaffold any project, or take any implementation action until a design has been presented and the user has approved it. This applies to EVERY project regardless of perceived simplicity.
</HARD-GATE>

## Anti-Pattern: "This Is Too Simple To Need A Design"

Every project goes through this process. A todo list, a single-function utility, a config change — all of them. "Simple" projects are where unexamined assumptions cause the most wasted work. The design can be short (a few sentences for truly simple projects), but it MUST be presented and approved.

## Checklist

Create a task for each of these items and complete them in order:

1. **Explore project context** — check files, docs, recent commits using file reading and search tools
2. **Ask clarifying questions** — one at a time, understand purpose/constraints/success criteria. Use multiple choice when possible
3. **Propose 2-3 approaches** — with trade-offs and recommendation
4. **Present design** — in sections scaled to their complexity, get user approval after each section
5. **Write design doc** — save to `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md` and commit
6. **Spec self-review** — quick inline check for placeholders, contradictions, ambiguity, scope
7. **User reviews written spec** — ask user to review the spec file before proceeding
8. **Transition to implementation** — invoke writing-plans skill to create implementation plan

## The Process

**Understanding the idea:**

- Check out the current project state first (files, docs, recent commits)
- Before asking detailed questions, assess scope: if the request describes multiple independent subsystems (e.g., "build a platform with chat, file storage, billing, and analytics"), flag this immediately
- If the project is too large for a single spec, help decompose into sub-projects
- For appropriately-scoped projects, ask questions one at a time to refine the idea
- Prefer multiple choice questions when possible, but open-ended is fine too
- Only one question per message

**Exploring approaches:**

- Propose 2-3 different approaches with trade-offs
- Present options conversationally with recommendation and reasoning

**Presenting the design:**

- Once understanding what is being built, present the design
- Scale each section to its complexity
- Ask after each section whether it looks right so far
- Cover: architecture, components, data flow, error handling, testing

**Design for isolation and clarity:**

- Break the system into smaller units with one clear purpose, well-defined interfaces, testable independently
- For each unit, answer: what does it do, how do you use it, what does it depend on?
- Smaller, well-bounded units are easier to work with

**Working in existing codebases:**

- Explore the current structure before proposing changes. Follow existing patterns.
- If existing code has problems affecting the work, include targeted improvements in the design
- Don't propose unrelated refactoring

## After the Design

**Documentation:**
- Write the validated design to `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`
- Commit the design document to git

**Spec Self-Review:**
1. **Placeholder scan:** Any "TBD", "TODO", incomplete sections? Fix them.
2. **Internal consistency:** Do any sections contradict each other?
3. **Scope check:** Is this focused enough for a single plan?
4. **Ambiguity check:** Could any requirement be interpreted two different ways?

**User Review Gate:**
Ask user to review the written spec. Wait for response before proceeding.

**Implementation:**
Invoke the writing-plans skill to create a detailed implementation plan. Do NOT invoke any other skill.

## Key Principles

- **One question at a time** - Don't overwhelm with multiple questions
- **Multiple choice preferred** - Easier to answer than open-ended when possible
- **YAGNI ruthlessly** - Remove unnecessary features from all designs
- **Explore alternatives** - Always propose 2-3 approaches before settling
- **Incremental validation** - Present design, get approval before moving on

## Red Flags - STOP

- Jumping to code before presenting design
- Skipping user approval gate
- Not exploring the existing codebase first
- Proposing only one approach without trade-off discussion
