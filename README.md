<p align="center">
  <img src="logo.png" width="120">
</p>

<h1 align="center">XP-MCP</h1>

<p align="center">
  <a href="https://x.com/xp"><img src="https://img.shields.io/badge/X-Follow-000000?style=for-the-badge&logo=x" alt="X"></a>
  <a href="https://xp.wtf"><img src="https://img.shields.io/badge/xp.wtf-Website-ff6b4a?style=for-the-badge" alt="Website"></a>
</p>

<p align="center">
  40+ AI agents with verified API knowledge. No hallucinations.
</p>

---

## What is this?

LLMs hallucinate API endpoints. XP-MCP fixes this by giving them verified documentation.

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   Your AI   │ ──── │   XP-MCP    │ ──── │  Real API   │
│             │      │   Server    │      │  (Binance,  │
│  Claude,    │      │             │      │  Polymarket │
│  GPT, etc   │      │  Verified   │      │  etc)       │
│             │      │  Docs +     │      │             │
└─────────────┘      │  Tools      │      └─────────────┘
                     └─────────────┘
```

Each agent contains:
- **CLAUDE.md** - Complete API documentation injected as context
- **Tools** - MCP-compatible functions with full schemas
- **Examples** - Working TypeScript code

---

## Quick Start

**Option 1: MCP (Cursor, Claude Desktop)**

Add to `.cursor/mcp.json`:
```json
{
  "mcpServers": {
    "xp-binance": { "url": "https://xp.wtf/mcp/binance/sse" },
    "xp-polymarket": { "url": "https://xp.wtf/mcp/polymarket/sse" }
  }
}
```

**Option 2: REST API**

```bash
# Get documentation for any agent
curl https://xp.wtf/agents/binance/context

# Execute a tool
curl -X POST https://xp.wtf/v1/binance/get_ticker_price \
  -H "Content-Type: application/json" \
  -d '{"symbol":"BTCUSDT"}'
```

---

## Agents

| Category | Agents |
|----------|--------|
| **Solana DeFi** | jupiter, raydium, meteora, moonshot, dflow, helius, solscan, vanish, sol-incinerator, privacy-cash |
| **Exchanges** | binance, bybit, coinbase, okx, hyperliquid |
| **Prediction Markets** | polymarket, kalshi |
| **Market Data** | coingecko, coinmarketcap, bitpay |
| **Social** | twitter, reddit, discord, slack, linkedin, soundcloud |
| **Dev Tools** | github, supabase, redis, pinata |
| **Cloud** | google-api, google-calendar, salesforce |
| **Payments** | stripe, paypal |
| **Comms** | twilio, mailchimp |
| **AI** | gemini |
| **DeFi** | lighter, bagsapp |

---

## API

Base URL: `https://xp.wtf`

| Endpoint | Description |
|----------|-------------|
| `GET /agents` | List all agents |
| `GET /agents/{name}/context` | Get CLAUDE.md |
| `GET /mcp/{agent}/sse` | MCP endpoint |
| `POST /v1/{agent}/{tool}` | Execute tool |

---

## Local Setup

```bash
git clone https://github.com/xptech/xp-mcp.git
cd agents/binance/mcp-server
npm install
npx tsx src/index.ts
```

---

<p align="center">
  <a href="https://xp.wtf">xp.wtf</a>
</p>
