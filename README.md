# Agent Specialists

A library of 40 specialized AI agents with deep API knowledge and MCP integration. Production-ready HTTP API included.

## Why This Exists

AI assistants hallucinate API endpoints, field names, and authentication patterns. They guess at how APIs work and get it wrong.

This project solves that by giving Claude (or any LLM) verified, complete API documentation as context. Each agent contains:

- Exact endpoints with request/response schemas
- Working code examples tested against real APIs
- Authentication patterns and error handling
- MCP tools for live API access

## How It Works

When you ask Claude about an API, it reads the agent's `CLAUDE.md` file which contains everything it needs to give accurate answers. No hallucination because the information is right there.

The MCP server lets Claude actually call the API, not just talk about it.

## Production API

The `server/` directory contains a production HTTP API that exposes all 40 agents:

```bash
# Health check
curl http://your-server:3000/health

# List agents
curl http://your-server:3000/agents

# Get agent context (for Claude injection)
curl http://your-server:3000/agents/binance/context

# Execute tool
curl -X POST http://your-server:3000/v1/binance/get_ticker_price \
  -H "x-api-key: your-key" \
  -H "Content-Type: application/json" \
  -d '{"symbol":"BTCUSDT"}'
```

Features:
- Rate limiting via Redis
- API key authentication
- All 40 agents with live API execution
- Auto-restart on failure

## Use Cases

**Building integrations** - Ask Claude to write code that uses Stripe, GitHub, or any supported API. It will use the correct endpoints and schemas.

**Debugging API issues** - Claude can reference the error documentation to diagnose problems with real context.

**Learning APIs** - Get accurate explanations of how an API works, with working examples you can run.

**Automation** - Connect the MCP server and let Claude execute API calls directly.

## Agents

### Solana
- **solscan** - Blockchain explorer, wallet tracking
- **helius** - RPC, DAS, webhooks, NFTs
- **jupiter** - DEX aggregator, token swaps
- **raydium** - AMM, liquidity pools
- **meteora** - DLMM, concentrated liquidity
- **moonshot** - Bonding curves, token launches
- **dflow** - Imperative/declarative swaps
- **privacy-cash** - Private transactions
- **vanish** - Privacy trading, stealth swaps
- **sol-incinerator** - Burn tokens, reclaim SOL

### Prediction Markets
- **polymarket** - CLOB, Gamma, Data APIs
- **kalshi** - Event contracts

### Exchanges
- **binance** - Spot trading, market data
- **bybit** - Derivatives, perpetuals
- **coinbase** - Exchange trading
- **okx** - Unified trading
- **hyperliquid** - Decentralized perpetuals

### Crypto Data
- **coinmarketcap** - Market cap, listings
- **coingecko** - Prices, market data

### DeFi
- **lighter** - DeFi trading
- **onlybags** - DeFi platform

### Payments
- **bitpay** - Crypto payments
- **paypal** - Online payments
- **stripe** - Payment processing

### AI
- **gemini** - Google Gemini API

### Social
- **twitter** - X/Twitter API
- **reddit** - Posts, comments
- **linkedin** - Professional networking
- **discord** - Bots, messaging
- **slack** - Team collaboration
- **soundcloud** - Audio streaming

### Development
- **github** - Repos, issues, PRs
- **supabase** - Database, auth, storage
- **redis** - Caching
- **pinata** - IPFS storage

### Cloud
- **google-api** - Drive, Sheets, Docs
- **google-calendar** - Calendar management
- **salesforce** - CRM, SOQL

### Communication
- **twilio** - SMS, voice
- **mailchimp** - Email marketing

## Local MCP Usage

Add to `.cursor/mcp.json`:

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

## Deployment

```bash
cd server
npm install
export REDIS_URL=redis://...
export ADMIN_KEY=your-admin-key
npx tsx src/index.ts
```

## Structure

```
agents/{name}/
├── CLAUDE.md           # API docs for AI context
├── README.md           # Usage
├── errors.md           # Error reference
├── mcp-config.json     # Config
├── examples/           # Code examples
└── mcp-server/src/     # MCP server

server/
├── src/index.ts        # HTTP API server
├── src/api-clients.ts  # Direct API implementations
└── package.json
```

## License

MIT
