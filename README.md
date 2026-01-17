<div align="center">

<img src="xpmcp.png" alt="XP MCP" width="350">

# Agent Specialists

**40 specialized AI agents with deep API knowledge and MCP integration**

[![Twitter](https://img.shields.io/badge/Twitter-000000?style=flat-square&logo=x&logoColor=white)](https://x.com/xp)
[![Website](https://img.shields.io/badge/Website-000000?style=flat-square&logo=googlechrome&logoColor=white)](https://xp.wtf)

</div>

---

### Why

AI assistants hallucinate API endpoints and schemas. This project provides verified documentation and live API execution.

### What's Included

- Complete API documentation for each agent
- Working code examples
- MCP tools for live execution
- Production HTTP API server

---

## Quick Start

**HTTP API**
```bash
curl http://your-server:3000/v1/binance/get_ticker_price \
  -H "x-api-key: your-key" \
  -H "Content-Type: application/json" \
  -d '{"symbol":"BTCUSDT"}'
```

**Local MCP** — Add to `.cursor/mcp.json`:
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

---

## Endpoints

| Route | Method | Description |
|:------|:------:|:------------|
| `/health` | GET | Health check |
| `/agents` | GET | List agents |
| `/agents/{agent}/context` | GET | Get CLAUDE.md |
| `/v1/{agent}/{tool}` | POST | Execute tool |
| `/admin/keys` | POST | Create API key |

---

## Agents

<details>
<summary><b>Solana</b></summary>

| Agent | Description |
|:------|:------------|
| solscan | Blockchain explorer |
| helius | RPC, DAS, NFTs |
| jupiter | DEX aggregator |
| raydium | AMM, pools |
| meteora | DLMM |
| moonshot | Token launches |
| dflow | Swaps |
| privacy-cash | Private txs |
| vanish | Stealth swaps |
| sol-incinerator | Burn tokens |

</details>

<details>
<summary><b>Exchanges</b></summary>

| Agent | Description |
|:------|:------------|
| binance | Spot trading |
| bybit | Derivatives |
| coinbase | Exchange |
| okx | Unified trading |
| hyperliquid | Perps |

</details>

<details>
<summary><b>Prediction Markets</b></summary>

| Agent | Description |
|:------|:------------|
| polymarket | CLOB, Gamma |
| kalshi | Event contracts |

</details>

<details>
<summary><b>Crypto Data</b></summary>

| Agent | Description |
|:------|:------------|
| coinmarketcap | Market cap |
| coingecko | Prices |
| bitpay | Rates |

</details>

<details>
<summary><b>DeFi</b></summary>

| Agent | Description |
|:------|:------------|
| lighter | Trading |
| onlybags | Platform |

</details>

<details>
<summary><b>Social</b></summary>

| Agent | Description |
|:------|:------------|
| twitter | X API |
| reddit | Posts |
| linkedin | Networking |
| discord | Bots |
| slack | Messaging |
| soundcloud | Audio |

</details>

<details>
<summary><b>Development</b></summary>

| Agent | Description |
|:------|:------------|
| github | Repos, PRs |
| supabase | Database |
| redis | Caching |
| pinata | IPFS |

</details>

<details>
<summary><b>Cloud</b></summary>

| Agent | Description |
|:------|:------------|
| google-api | Drive, Sheets |
| google-calendar | Calendar |
| salesforce | CRM |

</details>

<details>
<summary><b>Payments</b></summary>

| Agent | Description |
|:------|:------------|
| stripe | Payments |
| paypal | Payments |
| twilio | SMS |
| mailchimp | Email |

</details>

<details>
<summary><b>AI</b></summary>

| Agent | Description |
|:------|:------------|
| gemini | Text generation |

</details>

---

## Public APIs

No credentials required:

`polymarket` `binance` `bybit` `coinbase` `okx` `hyperliquid` `coingecko` `kalshi` `bitpay` `github` `reddit` `raydium`

---

## Deploy

```bash
cd server && npm install
export REDIS_URL=redis://localhost:6379
export ADMIN_KEY=your-key
npx tsx src/index.ts
```

---

## Structure

```
agents/{name}/
├── CLAUDE.md        # API docs
├── errors.md        # Error codes
├── examples/        # Code samples
└── mcp-server/src/  # MCP server

server/
├── src/index.ts     # HTTP API
└── src/api-clients.ts
```

---

<div align="center">

MIT License

</div>
