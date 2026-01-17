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

### Solana Ecosystem
| Agent | Description | Status |
|-------|-------------|--------|
| [solscan](./agents/solscan/) | Solana blockchain explorer | ✅ Ready |
| [helius](./agents/helius/) | Solana RPC, DAS, webhooks | ✅ Ready |
| [jupiter](./agents/jupiter/) | Solana DEX aggregator | ✅ Ready |
| [raydium](./agents/raydium/) | AMM, liquidity pools | ✅ Ready |
| [meteora](./agents/meteora/) | DLMM, concentrated liquidity | ✅ Ready |
| [moonshot](./agents/moonshot/) | Bonding curves, token launches | ✅ Ready |
| [dflow](./agents/dflow/) | Imperative/declarative swaps | ✅ Ready |
| [privacy-cash](./agents/privacy-cash/) | Private transactions | ✅ Ready |
| [vanish](./agents/vanish/) | Privacy trading, stealth swaps | ✅ Ready |
| [sol-incinerator](./agents/sol-incinerator/) | Burn tokens, reclaim SOL | ✅ Ready |

### Prediction Markets
| Agent | Description | Status |
|-------|-------------|--------|
| [polymarket](./agents/polymarket/) | Prediction markets (CLOB, Gamma, Data APIs) | ✅ Ready |
| [kalshi](./agents/kalshi/) | Event contracts, regulated exchange | ✅ Ready |

### Centralized Exchanges
| Agent | Description | Status |
|-------|-------------|--------|
| [binance](./agents/binance/) | Spot trading, market data | ✅ Ready |
| [bybit](./agents/bybit/) | Derivatives, perpetuals | ✅ Ready |
| [coinbase](./agents/coinbase/) | Exchange trading | ✅ Ready |
| [okx](./agents/okx/) | Unified trading (spot/derivatives) | ✅ Ready |
| [hyperliquid](./agents/hyperliquid/) | Decentralized perpetuals | ✅ Ready |

### Crypto Data & Analytics
| Agent | Description | Status |
|-------|-------------|--------|
| [coinmarketcap](./agents/coinmarketcap/) | Market cap, listings, quotes | ✅ Ready |
| [coingecko](./agents/coingecko/) | Crypto prices, market data | ✅ Ready |

### DeFi & Trading
| Agent | Description | Status |
|-------|-------------|--------|
| [lighter](./agents/lighter/) | DeFi trading platform | ✅ Ready |
| [onlybags](./agents/onlybags/) | DeFi platform | ✅ Ready |

### Payments
| Agent | Description | Status |
|-------|-------------|--------|
| [bitpay](./agents/bitpay/) | Crypto payment processing | ✅ Ready |
| [paypal](./agents/paypal/) | Online payments, payouts | ✅ Ready |
| [stripe](./agents/stripe/) | Payment processing, subscriptions | ✅ Ready |

### Artificial Intelligence
| Agent | Description | Status |
|-------|-------------|--------|
| [gemini](./agents/gemini/) | Google Gemini AI | ✅ Ready |

### Social Media & Communication
| Agent | Description | Status |
|-------|-------------|--------|
| [twitter](./agents/twitter/) | X/Twitter API | ✅ Ready |
| [reddit](./agents/reddit/) | Reddit posts, comments | ✅ Ready |
| [linkedin](./agents/linkedin/) | Professional networking | ✅ Ready |
| [discord](./agents/discord/) | Discord bots, messaging | ✅ Ready |
| [slack](./agents/slack/) | Team collaboration | ✅ Ready |
| [soundcloud](./agents/soundcloud/) | Audio streaming | ✅ Ready |

### Development & Infrastructure
| Agent | Description | Status |
|-------|-------------|--------|
| [github](./agents/github/) | Repos, issues, PRs | ✅ Ready |
| [supabase](./agents/supabase/) | Database, auth, storage | ✅ Ready |
| [redis](./agents/redis/) | Caching, data store | ✅ Ready |
| [pinata](./agents/pinata/) | IPFS, Web3 storage | ✅ Ready |

### Cloud & Productivity
| Agent | Description | Status |
|-------|-------------|--------|
| [google-api](./agents/google-api/) | Drive, Sheets, Docs | ✅ Ready |
| [google-calendar](./agents/google-calendar/) | Calendar management | ✅ Ready |
| [salesforce](./agents/salesforce/) | CRM, SOQL queries | ✅ Ready |

### Communication & Marketing
| Agent | Description | Status |
|-------|-------------|--------|
| [twilio](./agents/twilio/) | SMS, voice calls | ✅ Ready |
| [mailchimp](./agents/mailchimp/) | Email marketing | ✅ Ready |

### Coming Soon
| Agent | Description | Status |
|-------|-------------|--------|
| etherscan | Ethereum explorer | 🔜 Coming |
| alchemy | Web3 infrastructure | 🔜 Coming |
| openai | OpenAI API | 🔜 Coming |
| anthropic | Claude API | 🔜 Coming |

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
├── .cursorrules                 # Agent routing rules
├── agents/
│   ├── README.md               # How to create agents
│   ├── polymarket/             # ✅ Prediction markets
│   ├── solscan/                # ✅ Solana explorer
│   ├── helius/                 # ✅ Solana RPC & DAS
│   ├── jupiter/                # ✅ DEX aggregator
│   ├── github/                 # ✅ GitHub API
│   ├── stripe/                 # ✅ Payments
│   ├── twilio/                 # ✅ SMS/Voice
│   └── ...                     # 40+ more agents
├── docs/                       # Documentation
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
