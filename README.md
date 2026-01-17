<p align="center">
  <img src="XPLOGO.png" width="120">
</p>

<h1 align="center">XP-MCP: Specialized AI Agents with Verified API Knowledge</h1>

<p align="center">
  <a href="https://x.com/xp"><img src="https://img.shields.io/badge/X.com-Follow-000000?style=for-the-badge&logo=x&logoColor=white" alt="X.com"></a>
  &nbsp;&nbsp;
  <a href="https://xp.wtf"><img src="https://img.shields.io/badge/Website-xp.wtf-3b82f6?style=for-the-badge&logo=google-chrome&logoColor=white" alt="Website"></a>
</p>

<p align="center">
XP-MCP is a library of 40+ specialized AI agents, each with deep knowledge of specific APIs. Instead of hallucinating endpoints, these agents are injected with verified documentation, schemas, and working examples. Deploy them via our hosted API or run locally with MCP.
</p>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Quick Start](#quick-start)
- [Available Agents](#available-agents)
- [API Reference](#api-reference)
- [Local Setup](#local-setup)

---

## Overview

LLMs frequently hallucinate API endpoints, parameters, and authentication flows. XP-MCP solves this by providing specialized agents that have been trained on verified, production-tested documentation for each API.

Each agent includes:
- **CLAUDE.md** - Complete API reference injected as context
- **examples/** - Working TypeScript code samples
- **mcp-server/** - Executable MCP tools for direct integration

## Features

- **40+ Specialized Agents** - Solana DeFi, exchanges, payments, social APIs, dev tools
- **Zero Hallucinations** - Every endpoint, schema, and auth pattern is verified
- **Hosted API** - Production-ready HTTP endpoints, no setup required
- **MCP Compatible** - Works with Cursor, Claude Desktop, and any MCP client
- **Context Injection** - Get raw CLAUDE.md to enhance any LLM

## Quick Start

### Get Agent Context
Inject verified API knowledge into any LLM:
```bash
curl http://212.85.84.41:31777/agents/binance/context
```

### Execute Tools
Run agent tools directly via HTTP:
```bash
curl -X POST http://212.85.84.41:31777/v1/binance/get_ticker_price \
  -H "x-api-key: xp_b175919efc034d489d90bc60fb9906a7" \
  -H "Content-Type: application/json" \
  -d '{"symbol":"BTCUSDT"}'
```

## Available Agents

| Category | Agents |
|:--------:|--------|
| **Solana** | solscan, helius, jupiter, raydium, meteora, moonshot, dflow, vanish, sol-incinerator, privacy-cash |
| **Exchanges** | binance, bybit, coinbase, okx, hyperliquid |
| **Markets** | polymarket, kalshi |
| **Data** | coingecko, coinmarketcap, bitpay |
| **DeFi** | lighter, onlybags |
| **Social** | twitter, reddit, discord, slack, linkedin, soundcloud |
| **Dev** | github, supabase, redis, pinata |
| **Cloud** | google-api, google-calendar, salesforce |
| **Payments** | stripe, paypal |
| **Comms** | twilio, mailchimp |
| **AI** | gemini |

## API Reference

<p align="center"><b>Base URL:</b> <code>http://212.85.84.41:31777</code></p>

| Endpoint | Method | Description |
|:---------|:------:|:------------|
| `/health` | GET | Service status |
| `/agents` | GET | List all available agents |
| `/agents/{name}` | GET | Get agent details and tools |
| `/agents/{name}/context` | GET | Get CLAUDE.md for context injection |
| `/v1/{agent}/{tool}` | POST | Execute a specific tool (requires API key) |

## Local Setup

Add agents to your `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["tsx", "agents/github/mcp-server/src/index.ts"],
      "env": {
        "GITHUB_TOKEN": "your-token"
      }
    },
    "binance": {
      "command": "npx",
      "args": ["tsx", "agents/binance/mcp-server/src/index.ts"],
      "env": {
        "BINANCE_API_KEY": "your-key",
        "BINANCE_SECRET": "your-secret"
      }
    }
  }
}
```

---

<p align="center">
  <a href="https://xp.wtf">xp.wtf</a>
</p>
