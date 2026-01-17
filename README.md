<p align="center">
  <img src="xpmcp.png" width="400">
</p>

<p align="center">
  <a href="https://x.com/xp">x.com/xp</a> · <a href="https://xp.wtf">xp.wtf</a>
</p>

---

Specialized AI agents with verified API documentation. No hallucinations.

## Usage

Get context for any agent:
```
curl http://212.85.84.41:31777/agents/binance/context
```

Execute tools:
```
curl -X POST http://212.85.84.41:31777/v1/binance/get_ticker_price \
  -H "x-api-key: xp_b175919efc034d489d90bc60fb9906a7" \
  -H "Content-Type: application/json" \
  -d '{"symbol":"BTCUSDT"}'
```

## Agents

**Solana**: solscan, helius, jupiter, raydium, meteora, moonshot, dflow, vanish, sol-incinerator, privacy-cash

**Exchanges**: binance, bybit, coinbase, okx, hyperliquid

**Markets**: polymarket, kalshi

**Data**: coingecko, coinmarketcap, bitpay

**DeFi**: lighter, onlybags

**Social**: twitter, reddit, discord, slack, linkedin, soundcloud

**Dev**: github, supabase, redis, pinata

**Cloud**: google-api, google-calendar, salesforce

**Payments**: stripe, paypal

**Comms**: twilio, mailchimp

**AI**: gemini

## API

| Endpoint | Description |
|----------|-------------|
| `GET /health` | Status check |
| `GET /agents` | List agents |
| `GET /agents/{name}` | Agent details |
| `GET /agents/{name}/context` | Get CLAUDE.md |
| `POST /v1/{agent}/{tool}` | Execute tool |

## Local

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
