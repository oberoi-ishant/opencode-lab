# OpenCode & AI Harness Cheat Sheet

## 1. The Harness Mental Model
- **Model + Harness = Coding Agent**
- **Harness (`OpenCode` / `nutanix-harness`):** Terminal UI, file tools (`read`, `edit`, `bash`), rules, skills, subagents, and MCP connectors.
- **Model (`Muse-Ember`, `muse-spark-816b`, `qwen3.5:9b`):** The AI brain generating decisions and code.

---

## 2. Folder Layout (Always at Project Root)
```text
project-root/
├── AGENTS.md                        # Always-on project rules (loaded every prompt)
├── opencode.json                    # Project config & MCP servers
├── package.json
├── .opencode/
│   ├── skills/<name>/SKILL.md       # On-demand workflow blueprints (loaded when relevant)
│   ├── commands/<name>.md           # Custom slash commands (e.g., /audit)
│   └── agents/<name>.md             # Custom subagents (e.g., @reviewer)
└── src/                             # Application source code only
```

---

## 3. Essential Keyboard Shortcuts & Commands

### Modes & Execution

| Shortcut / Command | What It Does |
| :--- | :--- |
| **`Tab`** | Toggle between **Plan** mode (read-only architecture) and **Build** mode (edits files). |
| **`Esc` `Esc`** (or **`Ctrl+C`** once) | Interrupt/stop the agent immediately mid-task without exiting OpenCode. |
| **`/undo`** | Revert the last file edits on disk and roll back that conversation step. |
| **`/redo`** | Re-apply changes undone with `/undo`. |
| **`/exit`** (or **`Ctrl+C`** twice) | Exit the OpenCode terminal UI. |

### Context & Session Hygiene

| Command | When to Use It |
| :--- | :--- |
| **`/btw <question>`** | Ask a quick side question without interrupting work or cluttering main context. |
| **`/compact`** | Compress long chat history into a lightweight checkpoint while continuing the **same feature**. |
| **`/new`** | Start a completely fresh chat at 0 tokens for an **unrelated task** (old chat stays saved). |
| **`/fork`** | Clone your current conversation branch to test an alternative idea (commit git first!). |
| **`/sessions`** | List and switch between saved or forked sessions. |

### Harness & Tools

| Command / Mention | What It Does |
| :--- | :--- |
| **`/init`** | Auto-generate a starter `AGENTS.md` by scanning `package.json` and repo files. |
| **`/models`** | Switch between cloud models (`Muse-Ember`) and local Ollama models (`qwen3.5:9b`). |
| **`/mcp`** | View or toggle connected MCP servers (like Playwright) to save context tokens. |
| **`@<file-path>`** | Inject a specific file directly (e.g., `@src/App.tsx`) to skip folder searches. |
| **`@explore`** | Built-in read-only subagent for codebase searches and flow diagrams (keeps main context light). |
| **`@code-reviewer`** | Custom read-only subagent (`write: false`) for unbiased TypeScript & accessibility audits. |

---

## 4. Golden Workflow for Frontend Features
1. **Plan (`Tab` -> Plan):** Ask `@explore` to map existing state/props, then plan the feature using your `SKILL.md` blueprint.
2. **Build (`Tab` -> Build):** Implement the plan and let OpenCode run `npx tsc --noEmit`.
3. **Audit (`@code-reviewer` / `/audit`):** Run a cold, read-only review against `AGENTS.md` rules.
4. **Verify (`Playwright MCP`):** Test the live `localhost` UI and check console errors.
5. **Maintain Context:** Run `/compact` after finishing a milestone, or `/new` before starting a new feature.

---

## 5. Terminal Maintenance Commands (macOS)
```bash
# Reload OpenCode background service after adding new commands, agents, or MCP servers
opencode service restart

# Start / Stop local Ollama background service (for 100% offline mode)
brew services start ollama
brew services stop ollama

# Check if any local model is loaded in Mac RAM & flush it immediately
ollama ps
ollama stop qwen3.5:9b
```
