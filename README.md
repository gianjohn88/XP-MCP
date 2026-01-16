# 🤖 Agent Specialists

**A library of specialized AI agents with deep API knowledge and MCP integration.**

## The Problem

AI coding assistants hallucinate API endpoints, field names, and authentication patterns. They don't know how APIs actually work.

## The Solution

**Specialized agents** that have:
- ✅ Complete API documentation embedded in context
- ✅ Working code examples (not hallucinated)
- ✅ MCP servers for live API access
- ✅ Error references with solutions

## 📦 Available Agents

| Agent | Description | Status |
|-------|-------------|--------|
| [polymarket](./agents/polymarket/) | Prediction markets (CLOB, Gamma, Data APIs) | ✅ Ready |
| solscan | Solana blockchain explorer | 🔜 Coming |
| jupiter | Solana DEX aggregator | 🔜 Coming |
| helius | Solana RPC & webhooks | 🔜 Coming |
| birdeye | Solana token analytics | 🔜 Coming |
| coingecko | Crypto prices & data | 🔜 Coming |
| etherscan | Ethereum explorer | 🔜 Coming |
| alchemy | Web3 infrastructure | 🔜 Coming |
| stripe | Payment processing | 🔜 Coming |
| twilio | SMS/Voice | 🔜 Coming |
| sendgrid | Email | 🔜 Coming |
| github | GitHub API | 🔜 Coming |
| discord | Discord bot API | 🔜 Coming |
| telegram | Telegram bot API | 🔜 Coming |
| twitter | Twitter/X API | 🔜 Coming |
| openai | OpenAI API | 🔜 Coming |
| anthropic | Claude API | 🔜 Coming |
| supabase | Database, Auth, Storage | 🔜 Coming |
| firebase | Firebase services | 🔜 Coming |
| notion | Notion API | 🔜 Coming |
| airtable | Airtable API | 🔜 Coming |
| google-sheets | Google Sheets API | 🔜 Coming |
| google-drive | Google Drive API | 🔜 Coming |
| shopify | E-commerce API | 🔜 Coming |
| plaid | Banking/Finance | 🔜 Coming |
| aws-s3 | AWS S3 storage | 🔜 Coming |
| cloudflare | Workers, KV, R2 | 🔜 Coming |
| vercel | Deployment API | 🔜 Coming |

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/agent-specialists.git
cd agent-specialists
npm install
```

### 2. Add an Agent to Cursor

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

### 3. Use the Agent

The agent now has specialized tools:

```
User: Find prediction markets about AI

Agent: [Uses polymarket_get_markets tool]
       Found 5 markets:
       1. "Will GPT-5 release in 2026?" - YES: 42¢
       ...
```

## 📁 Project Structure

```
agent-specialists/
├── README.md                    # This file
├── package.json                 # Project config
├── agents/
│   ├── README.md               # How to create agents
│   ├── polymarket/             # ✅ Polymarket specialist
│   │   ├── CLAUDE.md           # Agent context (API docs, schemas)
│   │   ├── README.md           # Usage documentation
│   │   ├── errors.md           # Error reference
│   │   ├── examples/           # Working code examples
│   │   └── mcp-server/         # MCP server with tools
│   ├── solscan/                # 🔜 Solscan specialist
│   ├── jupiter/                # 🔜 Jupiter specialist
│   └── ...
├── shared/
│   └── mcp-utils/              # Shared MCP utilities
├── templates/
│   └── agent-template/         # Template for new agents
└── scripts/
    └── create-agent.js         # Script to scaffold new agents
```

## 🏗️ Agent Structure

Each agent follows this pattern:

```
agents/{name}/
├── CLAUDE.md           # 🧠 Agent context document
│                       #    - API endpoints & methods
│                       #    - TypeScript schemas
│                       #    - Authentication patterns
│                       #    - Working code examples
│                       #    - DO NOT / ALWAYS rules
├── README.md           # 📖 Usage documentation
├── errors.md           # ⚠️ Error reference & solutions
├── examples/           # 💻 Working code examples
│   ├── basic-usage.ts
│   ├── authentication.ts
│   └── advanced.ts
└── mcp-server/         # 🔌 MCP server
    ├── package.json
    ├── tsconfig.json
    └── src/
        └── index.ts    # Tool implementations
```

## 🔧 MCP Tools Pattern

Each agent exposes tools following this naming convention:

```
{agent}_get_{resources}     # List/search resources
{agent}_get_{resource}      # Get single resource
{agent}_create_{resource}   # Create resource
{agent}_update_{resource}   # Update resource
{agent}_delete_{resource}   # Delete resource
```

Example for Polymarket:
- `polymarket_get_markets` - Search markets
- `polymarket_get_market` - Get market details
- `polymarket_get_orderbook` - Get orderbook
- `polymarket_get_price` - Get execution price

## 📝 Creating a New Agent

### Option 1: Use the Script

```bash
npm run new-agent -- --name solscan --description "Solana blockchain explorer"
```

### Option 2: Manual

1. Copy `templates/agent-template/` to `agents/{name}/`
2. Fill in `CLAUDE.md` with API documentation
3. Implement MCP tools in `mcp-server/src/index.ts`
4. Add working examples
5. Document common errors

See [agents/README.md](./agents/README.md) for detailed instructions.

## 🎯 Design Principles

1. **No Hallucination** - Every endpoint, field, and pattern is documented
2. **Working Examples** - Code that actually runs, tested against real APIs
3. **Error Handling** - Common errors documented with solutions
4. **Live Access** - MCP servers provide real-time API access
5. **Self-Contained** - Each agent is independently usable

## 🤝 Contributing

1. Pick an API from the roadmap (or suggest one)
2. Create the agent following the template
3. Test against the real API
4. Submit a PR

## 📚 Resources

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [MCP SDK](https://github.com/modelcontextprotocol/sdk)
- [Cursor MCP Docs](https://docs.cursor.com/context/model-context-protocol)

## 📄 License

MIT
