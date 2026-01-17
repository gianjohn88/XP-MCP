<div align="center">

# Agent Specialists

<img src="xpmcp.png" alt="XP MCP" width="400">

[![Twitter](https://img.shields.io/badge/Twitter-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/xp)
[![Website](https://img.shields.io/badge/Website-000000?style=for-the-badge&logo=googlechrome&logoColor=white)](https://xp.wtf)

</div>

A library of 40 specialized AI agents with deep API knowledge and MCP integration.

## Overview

AI assistants hallucinate API endpoints, field names, and authentication patterns. This project solves that by providing verified, complete API documentation as context.

Each agent contains:
- Exact endpoints with request/response schemas
- Working code examples tested against real APIs
- Authentication patterns and error handling
- MCP tools for live API execution

## Quick Start

### Option 1: Production HTTP API

```bash
# Health check
curl http://your-server:3000/health

# List all agents
curl http://your-server:3000/agents

# Get agent documentation (for Claude context injection)
curl http://your-server:3000/agents/binance/context

# Execute a tool
curl -X POST http://your-server:3000/v1/binance/get_ticker_price \
  -H "x-api-key: your-key" \
  -H "Content-Type: application/json" \
  -d '{"symbol":"BTCUSDT"}'
```

### Option 2: Local MCP Server

Add to `.cursor/mcp.json`:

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

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/agents` | GET | List all 40 agents |
| `/agents/{agent}` | GET | Agent details and available tools |
| `/agents/{agent}/context` | GET | Full CLAUDE.md for context injection |
| `/v1/{agent}/{tool}` | POST | Execute tool (requires API key) |
| `/admin/keys` | POST | Create API key (requires admin key) |
| `/admin/stats` | GET | Usage statistics |

## Agents

### Solana Ecosystem

| Agent | Description |
|-------|-------------|
| solscan | Blockchain explorer, wallet tracking |
| helius | RPC, DAS, webhooks, NFTs |
| jupiter | DEX aggregator, token swaps |
| raydium | AMM, liquidity pools |
| meteora | DLMM, concentrated liquidity |
| moonshot | Bonding curves, token launches |
| dflow | Imperative/declarative swaps |
| privacy-cash | Private transactions |
| vanish | Privacy trading, stealth swaps |
| sol-incinerator | Burn tokens, reclaim SOL |

### Prediction Markets

| Agent | Description |
|-------|-------------|
| polymarket | CLOB, Gamma, Data APIs |
| kalshi | Event contracts |

### Centralized Exchanges

| Agent | Description |
|-------|-------------|
| binance | Spot trading, market data |
| bybit | Derivatives, perpetuals |
| coinbase | Exchange trading |
| okx | Unified trading |
| hyperliquid | Decentralized perpetuals |

### Crypto Data

| Agent | Description |
|-------|-------------|
| coinmarketcap | Market cap, listings |
| coingecko | Prices, market data |
| bitpay | Crypto payments, rates |

### DeFi

| Agent | Description |
|-------|-------------|
| lighter | DeFi trading |
| onlybags | DeFi platform |

### AI

| Agent | Description |
|-------|-------------|
| gemini | Google Gemini text generation |

### Social Media

| Agent | Description |
|-------|-------------|
| twitter | X/Twitter API |
| reddit | Posts, comments, search |
| linkedin | Professional networking |
| discord | Bots, messaging |
| slack | Team collaboration |
| soundcloud | Audio streaming |

### Development

| Agent | Description |
|-------|-------------|
| github | Repos, issues, PRs |
| supabase | Database, auth, storage |
| redis | Caching, data store |
| pinata | IPFS/Web3 storage |

### Cloud & Productivity

| Agent | Description |
|-------|-------------|
| google-api | Drive, Sheets, Docs |
| google-calendar | Calendar management |
| salesforce | CRM, SOQL queries |

### Payments

| Agent | Description |
|-------|-------------|
| stripe | Payment processing |
| paypal | Online payments |

### Communication

| Agent | Description |
|-------|-------------|
| twilio | SMS, voice calls |
| mailchimp | Email marketing |

## Public APIs (No Key Required)

These agents work immediately without credentials:

- polymarket
- binance
- bybit
- coinbase
- okx
- hyperliquid
- coingecko
- kalshi
- bitpay
- github
- reddit
- raydium

## APIs Requiring Credentials

Pass credentials in the request body:

```bash
# Example: Stripe
curl -X POST http://your-server:3000/v1/stripe/get_balance \
  -H "x-api-key: your-api-key" \
  -H "Content-Type: application/json" \
  -d '{"secret_key":"sk_live_xxx"}'

# Example: Helius
curl -X POST http://your-server:3000/v1/helius/get_asset \
  -H "x-api-key: your-api-key" \
  -H "Content-Type: application/json" \
  -d '{"api_key":"your-helius-key","id":"asset-address"}'
```

## Deployment

### Requirements

- Node.js 20+
- Redis (for rate limiting)

### Setup

```bash
cd server
npm install

export REDIS_URL=redis://localhost:6379
export ADMIN_KEY=your-admin-key
export PORT=3000

npx tsx src/index.ts
```

### Production Features

- Rate limiting (100 req/min per API key)
- API key authentication
- Redis-backed session management
- Auto-restart on failure
- Nginx reverse proxy support

## Project Structure

```
agents/{name}/
├── CLAUDE.md           # Complete API documentation
├── README.md           # Agent overview
├── errors.md           # Error codes and solutions
├── mcp-config.json     # MCP configuration
├── examples/           # Working code examples
└── mcp-server/
    └── src/
        ├── index.ts    # MCP server entry
        ├── tools/      # Tool definitions
        ├── clients/    # API clients
        └── resources/  # MCP resources

server/
├── src/
│   ├── index.ts        # HTTP API server
│   └── api-clients.ts  # Direct API implementations
├── package.json
└── tsconfig.json
```

## How Claude Uses This

1. Fetch agent context: `GET /agents/polymarket/context`
2. Inject CLAUDE.md into conversation context
3. Claude now has complete API knowledge
4. Execute tools: `POST /v1/polymarket/get_markets`
5. Return accurate responses with real data

## License

MIT
