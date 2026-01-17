# 🤖 Agent Specialists

**A comprehensive library of 40+ specialized AI agents with deep API knowledge and MCP integration.**

Stop AI hallucinations. Every endpoint, field, and authentication pattern is documented and verified.

---

## 📦 Available Agents

### 🔗 Solana Ecosystem
| Agent | Description |
|-------|-------------|
| [Solscan](./agents/solscan/) | Blockchain explorer, wallet tracking |
| [Helius](./agents/helius/) | RPC, DAS, webhooks, NFTs |
| [Jupiter](./agents/jupiter/) | DEX aggregator, token swaps |
| [Raydium](./agents/raydium/) | AMM, liquidity pools |
| [Meteora](./agents/meteora/) | DLMM, concentrated liquidity |
| [Moonshot](./agents/moonshot/) | Bonding curves, token launches |
| [DFlow](./agents/dflow/) | Imperative/declarative swaps |
| [Privacy Cash](./agents/privacy-cash/) | Private transactions |
| [Vanish](./agents/vanish/) | Privacy trading, stealth swaps |
| [Sol Incinerator](./agents/sol-incinerator/) | Burn tokens, reclaim SOL |

### 📊 Prediction Markets
| Agent | Description |
|-------|-------------|
| [Polymarket](./agents/polymarket/) | CLOB, Gamma, Data APIs |
| [Kalshi](./agents/kalshi/) | Event contracts, regulated exchange |

### 💹 Centralized Exchanges
| Agent | Description |
|-------|-------------|
| [Binance](./agents/binance/) | Spot trading, market data |
| [Bybit](./agents/bybit/) | Derivatives, perpetuals |
| [Coinbase](./agents/coinbase/) | Exchange trading |
| [OKX](./agents/okx/) | Unified trading (spot/derivatives) |
| [Hyperliquid](./agents/hyperliquid/) | Decentralized perpetuals |

### 📈 Crypto Data & Analytics
| Agent | Description |
|-------|-------------|
| [CoinMarketCap](./agents/coinmarketcap/) | Market cap, listings, quotes |
| [CoinGecko](./agents/coingecko/) | Crypto prices, market data |

### 🏦 DeFi & Trading
| Agent | Description |
|-------|-------------|
| [Lighter](./agents/lighter/) | DeFi trading platform |
| [OnlyBAGs](./agents/onlybags/) | DeFi platform |

### 💳 Payments
| Agent | Description |
|-------|-------------|
| [BitPay](./agents/bitpay/) | Crypto payment processing |
| [PayPal](./agents/paypal/) | Online payments, payouts |
| [Stripe](./agents/stripe/) | Payment processing, subscriptions |

### 🤖 Artificial Intelligence
| Agent | Description |
|-------|-------------|
| [Google Gemini](./agents/gemini/) | Text generation, chat, embeddings |

### 💬 Social Media & Communication
| Agent | Description |
|-------|-------------|
| [Twitter/X](./agents/twitter/) | Tweets, users, DMs |
| [Reddit](./agents/reddit/) | Posts, comments, subreddits |
| [LinkedIn](./agents/linkedin/) | Professional networking |
| [Discord](./agents/discord/) | Bots, messaging, guilds |
| [Slack](./agents/slack/) | Team collaboration |
| [SoundCloud](./agents/soundcloud/) | Audio streaming |

### 🛠️ Development & Infrastructure
| Agent | Description |
|-------|-------------|
| [GitHub](./agents/github/) | Repos, issues, PRs |
| [Supabase](./agents/supabase/) | Database, auth, storage |
| [Redis](./agents/redis/) | Caching, data store |
| [Pinata](./agents/pinata/) | IPFS, Web3 storage |

### ☁️ Cloud & Productivity
| Agent | Description |
|-------|-------------|
| [Google API](./agents/google-api/) | Drive, Sheets, Docs |
| [Google Calendar](./agents/google-calendar/) | Calendar management |
| [Salesforce](./agents/salesforce/) | CRM, SOQL queries |

### 📧 Communication & Marketing
| Agent | Description |
|-------|-------------|
| [Twilio](./agents/twilio/) | SMS, voice calls |
| [Mailchimp](./agents/mailchimp/) | Email marketing |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/samtoast52-cyber/xptech.git
cd xptech
npm install
```

### 2. Add an Agent to Cursor

Edit `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["tsx", "agents/github/mcp-server/src/index.ts"],
      "env": { "GITHUB_TOKEN": "your-token" }
    }
  }
}
```

### 3. Use the Agent

```
User: Create an issue on my repo

Agent: [Uses github_create_issue tool]
       Created issue #42: "Bug fix needed"
```

---

## 🏗️ Agent Structure

```
agents/{name}/
├── CLAUDE.md           # API documentation for AI
├── README.md           # Usage docs
├── errors.md           # Error reference
├── mcp-config.json     # MCP configuration
├── examples/           # Working code examples
└── mcp-server/         # MCP server implementation
    └── src/
        ├── clients/    # API clients
        ├── tools/      # MCP tools
        └── index.ts    # Entry point
```

---

## 🔧 Tool Naming Convention

```
{agent}_get_{resources}     # List/search
{agent}_get_{resource}      # Get single
{agent}_create_{resource}   # Create
{agent}_update_{resource}   # Update
{agent}_delete_{resource}   # Delete
{agent}_health_check        # API health
```

---

## 📝 Creating a New Agent

```bash
npm run new-agent -- --name myapi --description "My API integration"
```

Or manually copy `templates/agent-template/` and customize.

---

## 🎯 Design Principles

- **No Hallucination** - Every endpoint documented
- **Working Examples** - Tested against real APIs
- **Error Handling** - Common errors with solutions
- **Live Access** - MCP servers for real-time API access
- **Self-Contained** - Each agent works independently

---

## 📄 License

MIT
