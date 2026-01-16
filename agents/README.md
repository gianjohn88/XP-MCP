# Specialized Agent Categories

This directory contains **specialized AI agent categories** - agents with deep knowledge of specific APIs, tools, and domains. Each category includes:

- **Context documentation** (`CLAUDE.md`) - API docs, schemas, patterns
- **Working examples** - Code that actually works, not hallucinated
- **MCP server** - Live API access via Model Context Protocol
- **Error reference** - Common errors and solutions

## 🎯 Why Specialized Agents?

AI agents typically struggle with APIs because they:
1. **Hallucinate** endpoint URLs and field names
2. **Don't understand** authentication patterns
3. **Miss** rate limits and error handling
4. **Lack** working code examples

Specialized agents solve this by embedding domain knowledge directly into the agent's context.

## 📁 Available Categories

| Category | Description | Status |
|----------|-------------|--------|
| [polymarket](./polymarket/) | Prediction markets API (CLOB, Gamma, Data) | ✅ Ready |
| solscan | Solana blockchain explorer API | 🔜 Coming |
| google-sheets | Google Sheets API | 🔜 Coming |
| stripe | Payment processing API | 🔜 Coming |

## 🚀 Using a Specialized Agent

### 1. Add MCP Server to Cursor

Edit `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "polymarket": {
      "command": "npx",
      "args": ["tsx", "agents/polymarket/mcp-server/src/index.ts"]
    }
  }
}
```

### 2. Include Context in Conversation

Reference the agent's `CLAUDE.md` file or include it in your system prompt:

```
You are a Polymarket specialist. Follow the patterns in agents/polymarket/CLAUDE.md
```

### 3. Use MCP Tools

The agent now has access to specialized tools:

```
User: Find open prediction markets about AI

Agent: [Uses polymarket_get_markets tool with query="AI"]
       Found 5 markets:
       1. "Will GPT-5 be released in 2026?" - YES: 45¢, NO: 55¢
       ...
```

## 🏗️ Creating a New Category

### 1. Create Directory Structure

```bash
mkdir -p agents/your-api/examples agents/your-api/mcp-server/src
```

### 2. Create Context Document

`agents/your-api/CLAUDE.md`:

```markdown
# Your API Specialist Agent

> You are a [Your API] specialist...

## 🔑 Authentication
[How to authenticate]

## 📡 API Endpoints
[Complete endpoint reference]

## 📦 Schemas
[TypeScript interfaces for all data types]

## 💡 Common Patterns
[Working code examples]

## ⚠️ Common Errors
[Error codes and solutions]

## 🚫 DO NOT
[Things the agent should never do]

## ✅ ALWAYS
[Things the agent should always do]
```

### 3. Create MCP Server

`agents/your-api/mcp-server/src/index.ts`:

```typescript
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
// ... implement tools for your API
```

### 4. Add Working Examples

`agents/your-api/examples/`:
- Fetch data examples
- Authentication examples
- Error handling examples

### 5. Create Error Reference

`agents/your-api/errors.md`:
- Common error codes
- Causes and solutions
- Debugging tips

## 🔧 Architecture

```
agents/
├── README.md                    # This file
├── polymarket/                  # Polymarket specialist
│   ├── CLAUDE.md               # Agent context
│   ├── README.md               # Category docs
│   ├── errors.md               # Error reference
│   ├── mcp-config.json         # MCP configuration
│   ├── examples/               # Working code
│   │   ├── fetch-markets.ts
│   │   ├── get-orderbook.ts
│   │   ├── place-order.ts
│   │   └── websocket-stream.ts
│   └── mcp-server/             # MCP server
│       ├── package.json
│       ├── tsconfig.json
│       └── src/
│           └── index.ts
├── solscan/                     # (Future) Solscan specialist
├── google-sheets/               # (Future) Google Sheets specialist
└── stripe/                      # (Future) Stripe specialist
```

## 🤝 Integration with Gas Town

These specialized agents can be integrated with Gas Town's multi-agent system:

```bash
# Create a specialized agent config
gt config agent set polymarket-agent "claude --context agents/polymarket/CLAUDE.md"

# Spawn a Polymarket specialist polecat
gt sling polymarket-task myproject --agent polymarket-agent
```

## 📚 Resources

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [MCP SDK](https://github.com/anthropics/anthropic-cookbook/tree/main/misc/mcp)
- [Gas Town](https://github.com/steveyegge/gastown)
