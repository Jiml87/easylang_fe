# AI agent configuration

Canonical definitions for project AI agents live here. Native IDE files under `.cursor/`, `.claude/`, and `.codex/` are generated and must not be edited by hand.

## Directory structure

```text
ai/
├── agents/
│   └── <agent-name>/
│       ├── agent.md          # shared behavior
│       ├── frontend.md       # stack-specific notes (this repo)
│       └── config.yaml       # generator metadata
├── instructions/             # shared instruction modules
├── scripts/
│   └── generate-agents.mts    # regenerates native configs
└── README.md
```

## Canonical source of truth

1. Edit files under `ai/agents/` and `ai/instructions/`.
2. Run `yarn agents:generate`.
3. Commit both the canonical sources and the regenerated IDE files.

Root `AGENTS.md` remains the product/development handbook for everyday coding agents. Specialized subagents are defined in `ai/`.

## Current agents

| Agent | Purpose |
| --- | --- |
| `dependency-updater-fe` | Analyze (default) or apply Yarn dependency updates (frontend) |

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

5. Run `yarn agents:generate`.
6. Verify outputs in `.cursor/agents/`, `.claude/agents/`, and `.codex/agents/`.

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
