<p align="center">
  <img src="XPLOGO.png" width="120">
</p>

<p align="center">
  <a href="https://x.com/xp">x.com/xp</a> · <a href="https://xp.wtf">xp.wtf</a>
</p>

---

Specialized AI agents with verified API documentation. Prevents hallucinations by injecting real endpoint schemas, auth patterns, and working examples into context.

**40 agents** covering Solana DeFi, exchanges, payments, social APIs, and more.

## Quick Start

Inject verified context into any LLM:
```bash
curl http://212.85.84.41:31777/agents/binance/context
```

Execute tools directly:
```bash
curl -X POST http://212.85.84.41:31777/v1/binance/get_ticker_price \
  -H "x-api-key: xp_b175919efc034d489d90bc60fb9906a7" \
  -H "Content-Type: application/json" \
  -d '{"symbol":"BTCUSDT"}'
```

## Agents

| Category | Agents |
|----------|--------|
| Solana | solscan, helius, jupiter, raydium, meteora, moonshot, dflow, vanish, sol-incinerator, privacy-cash |
| Exchanges | binance, bybit, coinbase, okx, hyperliquid |
| Markets | polymarket, kalshi |
| Data | coingecko, coinmarketcap, bitpay |
| DeFi | lighter, onlybags |
| Social | twitter, reddit, discord, slack, linkedin, soundcloud |
| Dev | github, supabase, redis, pinata |
| Cloud | google-api, google-calendar, salesforce |
| Payments | stripe, paypal |
| Comms | twilio, mailchimp |
| AI | gemini |

## API

```
GET  /health              Status
GET  /agents              List all
GET  /agents/{name}       Agent tools
GET  /agents/{name}/context   CLAUDE.md for injection
POST /v1/{agent}/{tool}   Execute (requires key)
```

## Local Setup

Add to `.cursor/mcp.json`:
```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["tsx", "agents/github/mcp-server/src/index.ts"],
      "env": { "GITHUB_TOKEN": "..." }
    }
  }
}
```

Each agent has `CLAUDE.md` (context), `examples/` (working code), and `mcp-server/` (tools).
