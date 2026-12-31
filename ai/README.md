# AI agent configuration

Canonical definitions for project AI agents and on-demand rules live here. Native IDE files under `.cursor/`, `.claude/`, `.codex/`, and `.agents/` are generated and must not be edited by hand.

## Directory structure

```text
ai/
├── agents/
│   └── <agent-name>/
│       ├── agent.md          # shared behavior
│       ├── frontend.md       # stack-specific notes (this repo)
│       └── config.yaml       # generator metadata
├── rules/
│   └── <rule-name>/
│       ├── rule.md           # workflow body
│       └── config.yaml       # generator metadata
├── instructions/             # shared instruction modules
├── scripts/
│   └── generate-agents.mts    # regenerates native configs
└── README.md
```

## Canonical source of truth

1. Edit files under `ai/agents/`, `ai/rules/`, and `ai/instructions/`.
2. Run `yarn agents:generate`.
3. Commit both the canonical sources and the regenerated IDE files.

Root `AGENTS.md` remains the product/development handbook for everyday coding agents. Specialized subagents are defined in `ai/`.

## Current agents

| Agent | Purpose |
| --- | --- |
| `code-reviewer` | Read-only review of the current change against the original task. Invoked on explicit request |
| `dependency-updater-fe` | Analyze (default) or apply Yarn dependency updates (frontend) |

## Current rules

| Rule | Purpose |
| --- | --- |
| `spec-workflow` | On-demand spec, plan, and tasks for a Next.js change |

## How to add a new agent

1. Create `ai/agents/<name>/`.
2. Add `agent.md` with shared behavior.
3. Add stack notes (`frontend.md` in this repo).
4. Add `config.yaml`:

```yaml
name: my-agent
description: "When to use this agent."
sources:
  - agent.md
  - frontend.md
instructions:
  - coding-standards.md
environments:
  cursor:
    enabled: true
    model: inherit
  claude:
    enabled: true
  codex:
    enabled: true
```

Add `readonly: true` under `cursor` for an agent that must not edit files.

5. Run `yarn agents:generate`.
6. Verify outputs in `.cursor/agents/`, `.claude/agents/`, and `.codex/agents/`.

## How to add a new rule

1. Create `ai/rules/<name>/`.
2. Add `rule.md` with the workflow body.
3. Add `config.yaml`:

```yaml
name: my-rule
description: "When to invoke this rule."
alwaysApply: false
sources:
  - rule.md
environments:
  cursor:
    enabled: true
  claude:
    enabled: true
  codex:
    enabled: true
```

4. Run `yarn agents:generate`.

`alwaysApply: false` stays out of the default prompt and is invoked by name:

| Editor | Output | Invoke |
| --- | --- | --- |
| Cursor | `.cursor/rules/<name>.mdc` | `@<name>` |
| Claude | `.claude/skills/<name>/SKILL.md` | `/<name>` |
| Codex | `.agents/skills/<name>/SKILL.md` | skill `<name>` |

Claude `.claude/rules/` loads every session unless it is path-scoped, so an on-demand workflow is a skill with `disable-model-invocation: true`. Codex `.codex/rules/*.rules` is a command allowlist, not instructions. `alwaysApply: true` writes a Claude rule with no `paths` frontmatter. Codex has no always-on rule file besides `AGENTS.md`, so that combination fails the generator.

## How to add a new AI environment

1. Extend `environments` in each agent `config.yaml`.
2. Add a renderer in `ai/scripts/generate-agents.mts`.
3. Document the output path in this README.
4. Regenerate and verify against that tool's official schema.

## How to modify shared instructions

Edit the files in `ai/instructions/`, then run `yarn agents:generate`. Agents reference these modules through `config.yaml` `instructions`; do not paste the same text into each agent.

## Regenerate

```bash
yarn agents:generate
```

The command is deterministic: unchanged sources produce identical output.

## Generated files (do not edit)

- `.cursor/agents/<name>.md`
- `.claude/agents/<name>.md`
- `.codex/agents/<name>.toml`
- `.cursor/rules/<name>.mdc`
- `.claude/skills/<name>/SKILL.md` or `.claude/rules/<name>.md`
- `.agents/skills/<name>/SKILL.md`
