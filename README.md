<p align="center">
  <img src="logo.png" width="140">
</p>

<h1 align="center">XP-MCP</h1>
<h3 align="center">Specialized AI Agents with Verified API Knowledge</h3>

<p align="center">
  <a href="https://x.com/xp"><img src="https://img.shields.io/badge/X.com-Follow-000000?style=for-the-badge&logo=x&logoColor=white" alt="X.com"></a>
  &nbsp;&nbsp;
  <a href="https://xp.wtf"><img src="https://img.shields.io/badge/Website-xp.wtf-3b82f6?style=for-the-badge&logo=google-chrome&logoColor=white" alt="Website"></a>
</p>

<p align="center">
40+ specialized AI agents with deep knowledge of specific APIs.<br>
No hallucinations. Verified documentation. Production-ready.
</p>

---

## Quick Start

Add to your `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "xp-binance": {
      "url": "https://xp.wtf/mcp/binance/sse"
    },
    "xp-polymarket": {
      "url": "https://xp.wtf/mcp/polymarket/sse"
    },
    "xp-solscan": {
      "url": "https://xp.wtf/mcp/solscan/sse"
    },
    "xp-jupiter": {
      "url": "https://xp.wtf/mcp/jupiter/sse"
    }
  }
}
```

---

## Architecture

```mermaid
graph TB
    subgraph "XP-MCP Platform"
        API[XP API Server<br>xp.wtf]
        
        subgraph "Agent Library"
            A1[Binance Agent]
            A2[Polymarket Agent]
            A3[Jupiter Agent]
            A4[GitHub Agent]
            AN[40+ More...]
        end
    end
    
    subgraph "Each Agent Contains"
        DOC[CLAUDE.md<br>Verified API Docs]
        TOOLS[MCP Tools<br>Executable Functions]
        EXAMPLES[Examples<br>Working Code]
    end
    
    USER[Your AI / LLM] --> |"1. Request Context"| API
    API --> |"2. Return CLAUDE.md"| USER
    USER --> |"3. Call Tools"| API
    API --> A1 & A2 & A3 & A4
    
    A1 --> DOC
    A1 --> TOOLS
    A1 --> EXAMPLES
    
    style API fill:#ff6b4a,stroke:#333,color:#fff
    style USER fill:#3b82f6,stroke:#333,color:#fff
    style DOC fill:#e8f5e9,stroke:#333
    style TOOLS fill:#e3f2fd,stroke:#333
    style EXAMPLES fill:#fff3e0,stroke:#333
```

---

## How It Works

```mermaid
sequenceDiagram
    participant You as Your App / AI
    participant XP as XP-MCP Server
    participant Agent as Specialized Agent
    participant API as External API
    
    You->>XP: GET /agents/binance/context
    XP->>Agent: Load CLAUDE.md
    Agent-->>XP: Verified documentation
    XP-->>You: Complete API knowledge
    
    Note over You: AI now has accurate<br>endpoint info
    
    You->>XP: POST /v1/binance/get_ticker_price
    XP->>Agent: Execute tool
    Agent->>API: Binance API call
    API-->>Agent: Response
    Agent-->>XP: Formatted result
    XP-->>You: Data
```

---

## The Problem

| Without XP-MCP | With XP-MCP |
|:---------------|:------------|
| LLM guesses endpoints | LLM gets verified docs |
| Hallucinated parameters | Accurate schemas |
| Broken code | Working code |

---

## Available Agents

| Category | Agents |
|----------|--------|
| **Solana DeFi** | solscan, helius, jupiter, raydium, meteora, moonshot, dflow, vanish, sol-incinerator, privacy-cash |
| **Exchanges** | binance, bybit, coinbase, okx, hyperliquid |
| **Prediction Markets** | polymarket, kalshi |
| **Market Data** | coingecko, coinmarketcap, bitpay |
| **DeFi** | lighter, bagsapp |
| **Social** | twitter, reddit, discord, slack, linkedin, soundcloud |
| **Dev Tools** | github, supabase, redis, pinata |
| **Cloud** | google-api, google-calendar, salesforce |
| **Payments** | stripe, paypal |
| **Communications** | twilio, mailchimp |
| **AI** | gemini |

---

## API Reference

| Endpoint | Method | Description |
|:---------|:------:|:------------|
| `/health` | GET | Service status |
| `/agents` | GET | List all agents |
| `/agents/{name}` | GET | Agent details and tools |
| `/agents/{name}/context` | GET | Get CLAUDE.md for context injection |
| `/mcp/{agent}/sse` | GET | MCP SSE endpoint |
| `/v1/{agent}/{tool}` | POST | Execute tool |

---

## Local Development

Clone and run locally:

```bash
git clone https://github.com/xptech/xp-mcp.git
cd xp-mcp

# Run a specific agent
cd agents/binance/mcp-server
npm install
BINANCE_API_KEY=xxx npx tsx src/index.ts
```

---

<p align="center">
  <a href="https://xp.wtf">xp.wtf</a>
</p>
