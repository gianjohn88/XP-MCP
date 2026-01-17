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

## The Problem We Solve

```mermaid
graph LR
    subgraph "Without XP-MCP"
        LLM1[LLM] --> |"Guesses endpoint"| WRONG[Wrong API Call]
        WRONG --> ERROR[Error / Hallucination]
    end
    
    subgraph "With XP-MCP"
        LLM2[LLM] --> |"Gets CLAUDE.md"| CORRECT[Verified Endpoint]
        CORRECT --> SUCCESS[Working Code]
    end
    
    style ERROR fill:#ffcdd2,stroke:#c62828
    style SUCCESS fill:#c8e6c9,stroke:#2e7d32
    style LLM1 fill:#e0e0e0,stroke:#333
    style LLM2 fill:#3b82f6,stroke:#333,color:#fff
```

---

## Quick Start

### 1. Get Agent Context
Inject verified API knowledge into any LLM:
```bash
curl https://xp.wtf/agents/binance/context
```

### 2. Execute Tools
Run agent tools directly via HTTP:
```bash
curl -X POST https://xp.wtf/v1/binance/get_ticker_price \
  -H "Content-Type: application/json" \
  -d '{"symbol":"BTCUSDT"}'
```

### 3. Use MCP (Cursor/Claude)
Add to your MCP config:
```json
{
  "mcpServers": {
    "xp-binance": {
      "url": "https://xp.wtf/mcp/binance/sse"
    },
    "xp-polymarket": {
      "url": "https://xp.wtf/mcp/polymarket/sse"
    }
  }
}
```

---

## Available Agents

```mermaid
graph TB
    subgraph SOLANA["Solana DeFi"]
        S1[solscan]
        S2[helius]
        S3[jupiter]
        S4[raydium]
        S5[meteora]
        S6[moonshot]
        S7[dflow]
        S8[vanish]
        S9[sol-incinerator]
        S10[privacy-cash]
    end
    
    subgraph EXCHANGES["Exchanges"]
        E1[binance]
        E2[bybit]
        E3[coinbase]
        E4[okx]
        E5[hyperliquid]
    end
    
    subgraph MARKETS["Prediction Markets"]
        M1[polymarket]
        M2[kalshi]
    end
    
    subgraph DATA["Market Data"]
        D1[coingecko]
        D2[coinmarketcap]
        D3[bitpay]
    end
    
    subgraph SOCIAL["Social"]
        SO1[twitter]
        SO2[reddit]
        SO3[discord]
        SO4[slack]
        SO5[linkedin]
        SO6[soundcloud]
    end
    
    subgraph DEV["Development"]
        DE1[github]
        DE2[supabase]
        DE3[redis]
        DE4[pinata]
    end
    
    subgraph CLOUD["Cloud & Productivity"]
        C1[google-api]
        C2[google-calendar]
        C3[salesforce]
    end
    
    subgraph PAYMENTS["Payments"]
        P1[stripe]
        P2[paypal]
    end
    
    subgraph COMMS["Communications"]
        CO1[twilio]
        CO2[mailchimp]
    end
    
    subgraph AI["AI"]
        AI1[gemini]
    end
    
    subgraph DEFI["DeFi"]
        DF1[lighter]
        DF2[bagsapp]
    end
    
    style SOLANA fill:#9945FF,stroke:#333,color:#fff
    style EXCHANGES fill:#F0B90B,stroke:#333
    style MARKETS fill:#00D395,stroke:#333
    style SOCIAL fill:#1DA1F2,stroke:#333,color:#fff
```

---

## Agent Structure

Each agent follows a consistent structure:

```
agents/{name}/
├── CLAUDE.md           # Complete API documentation
├── errors.md           # Error codes and handling
├── README.md           # Agent overview
├── mcp-config.json     # MCP configuration
├── examples/           # Working code samples
│   └── *.ts
└── mcp-server/         # Executable MCP tools
    └── src/
        ├── index.ts    # Server entry point
        ├── tools/      # Tool definitions
        ├── clients/    # API client
        └── resources/  # MCP resources
```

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

Add to Cursor MCP config:

```json
{
  "mcpServers": {
    "binance": {
      "command": "npx",
      "args": ["tsx", "agents/binance/mcp-server/src/index.ts"],
      "env": {
        "BINANCE_API_KEY": "your-key"
      }
    }
  }
}
```

---

<p align="center">
  <a href="https://xp.wtf">xp.wtf</a>
</p>
