# Agent Specialists

A library of 40+ specialized AI agents with deep API knowledge and MCP integration.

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

## Usage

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

## Structure

```
agents/{name}/
├── CLAUDE.md           # API docs for AI context
├── README.md           # Usage
├── errors.md           # Error reference
├── mcp-config.json     # Config
├── examples/           # Code examples
└── mcp-server/src/     # MCP server
```

## License

MIT
