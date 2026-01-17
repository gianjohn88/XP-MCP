<div align="center">

<img src="xpmcp.png" width="600" alt="XP-MCP Logo" style="border-radius: 10px; box-shadow: 0 0 20px rgba(0,0,0,0.1);">

# Agent Specialists

**The complete library of specialized AI agents with deep API knowledge.**

<br>

[![Twitter](https://img.shields.io/badge/X-Follow%20@xp-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/xp)
&nbsp;&nbsp;&nbsp;&nbsp;
[![Website](https://img.shields.io/badge/Website-xp.wtf-3b82f6?style=for-the-badge&logo=google-chrome&logoColor=white)](https://xp.wtf)

</div>

<br>
<br>

## ⚡ What is this?

**Agent Specialists** solves the AI hallucination problem. Instead of guessing API endpoints, we provide specialized agents injected with **verified, production-tested documentation**.

- **🎯 40+ Specialized Agents**: From Solana DeFi to Stripe Payments.
- **🧠 Zero Hallucinations**: Context-injected `CLAUDE.md` files ensure accuracy.
- **⚡ Live Execution**: Built-in MCP server to run tools immediately.
- **🚀 Production Ready**: HTTP API included for scaling to thousands of users.

---

## 🚀 Quick Start

### Use the Hosted API

We run a production cluster for you. No setup required.

**1. Get Verified Context**
Inject this into your LLM's system prompt to make it an expert:
```bash
curl http://212.85.84.41:31777/agents/binance/context
```

**2. Execute Tools**
Let the agent perform actions for you:
```bash
curl -X POST http://212.85.84.41:31777/v1/binance/get_ticker_price \
  -H "x-api-key: xp_b175919efc034d489d90bc60fb9906a7" \
  -H "Content-Type: application/json" \
  -d '{"symbol":"BTCUSDT"}'
```

### Or Run Locally

Add to your `.cursor/mcp.json`:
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

---

## 🧩 Agent Library

<div align="center">

| **Solana & DeFi** | **Exchanges & Data** | **Web2 & Infra** |
|:---:|:---:|:---:|
| `solscan` `helius` | `binance` `coinbase` | `twitter` `discord` |
| `jupiter` `raydium` | `bybit` `okx` | `github` `slack` |
| `meteora` `moonshot` | `hyperliquid` `kalshi` | `stripe` `paypal` |
| `dflow` `vanish` | `polymarket` `bitpay` | `google` `salesforce` |
| `privacy-cash` | `coingecko` `cmc` | `twilio` `mailchimp` |

</div>

<br>

<details>
<summary><strong>👇 Click to view detailed capabilities for all 40 agents</strong></summary>

<br>

| Category | Agent | Capabilities |
| :--- | :--- | :--- |
| **Solana** | **solscan** | Wallet tracking, token metadata, transaction history |
| | **helius** | High-performance RPC, webhooks, NFT data |
| | **jupiter** | Best-price token swaps, DCA, limit orders |
| | **raydium** | Liquidity pools, farming, AMM swaps |
| | **meteora** | DLMM concentrated liquidity positions |
| | **moonshot** | Token launchpad, bonding curves |
| | **dflow** | Intent-based trading, order flow |
| | **vanish** | Privacy-preserving transactions |
| | **sol-incinerator** | Burn tokens to reclaim rent |
| **Markets** | **polymarket** | Prediction market discovery, CLOB trading |
| | **kalshi** | Regulated event contracts |
| **Exchanges** | **binance** | Spot trading, extensive market data |
| | **bybit** | Derivatives, perpetuals, options |
| | **coinbase** | Regulated crypto exchange data |
| | **okx** | Unified account trading |
| | **hyperliquid** | High-performance decentralized perps |
| **Data** | **coingecko** | Global crypto prices, market cap |
| | **coinmarketcap** | Listings, quotes, metadata |
| | **bitpay** | Crypto payment rates and invoices |
| **DeFi** | **lighter** | Orderbook-based DEX |
| | **onlybags** | Social fi platform data |
| **Social** | **twitter** | Search tweets, user lookups |
| | **reddit** | Subreddit posts, comments, search |
| | **discord** | Server info, channel management |
| | **slack** | Channel history, messaging |
| | **linkedin** | Profile data, networking |
| | **soundcloud** | Track search, user profiles |
| **Dev** | **github** | Repo management, issues, PRs |
| | **supabase** | Database query, auth, storage |
| | **redis** | Key-value store operations |
| | **pinata** | IPFS pinning and storage |
| **Cloud** | **google-api** | Drive, Sheets, Docs integration |
| | **google-calendar** | Event scheduling and management |
| | **salesforce** | CRM object queries |
| **Payments** | **stripe** | Customer management, payments |
| | **paypal** | Orders, subscriptions |
| **Comms** | **twilio** | SMS sending, voice calls |
| | **mailchimp** | Email campaigns, subscriber lists |
| **AI** | **gemini** | Google's multimodal AI models |

</details>

---

## 🛠️ API Reference

**Base URL**: `http://212.85.84.41:31777`

| Endpoint | Method | Description | Auth |
| :--- | :---: | :--- | :---: |
| `/health` | `GET` | Check API status | ❌ |
| `/agents` | `GET` | List all available specialists | ❌ |
| `/agents/{name}` | `GET` | Get agent tools & details | ❌ |
| `/agents/{name}/context` | `GET` | Get verified context (CLAUDE.md) | ❌ |
| `/v1/{agent}/{tool}` | `POST` | Execute a specific tool | 🔑 |
| `/admin/keys` | `POST` | Generate new API keys | 🛡️ |

---

<div align="center">

<br>

**[xp.wtf](https://xp.wtf)**

</div>
