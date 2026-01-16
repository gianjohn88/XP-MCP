# Getting Started

This guide will help you set up and use Agent Specialists in your projects.

## Prerequisites

- Node.js 18+
- npm or yarn
- Cursor IDE (or any MCP-compatible client)

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/samtoast52-cyber/xptech.git
cd xptech
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install agent-specific dependencies
cd agents/polymarket/mcp-server && npm install
cd ../../../agents/solscan/mcp-server && npm install
```

### 3. Configure API Keys

Create a `.env` file or set environment variables:

```bash
# Polymarket (for trading features)
export POLYMARKET_API_KEY="your-key"
export POLYMARKET_API_SECRET="your-secret"
export POLYMARKET_PASSPHRASE="your-passphrase"

# Solscan
export SOLSCAN_API_KEY="your-key"
```

### 4. Add to Cursor MCP Config

Edit your Cursor MCP settings (`.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "polymarket": {
      "command": "npx",
      "args": ["tsx", "/path/to/agents/polymarket/mcp-server/src/index.ts"]
    },
    "solscan": {
      "command": "npx",
      "args": ["tsx", "/path/to/agents/solscan/mcp-server/src/index.ts"],
      "env": {
        "SOLSCAN_API_KEY": "your-key"
      }
    }
  }
}
```

## Usage

### With MCP Tools

Once configured, you can use the tools directly in Cursor:

```
User: What are the top prediction markets on Polymarket?

AI: [Uses polymarket_get_markets tool]
    Found 10 markets:
    1. "Will Bitcoin reach $100k?" - YES: 67¢
    ...
```

```
User: Show me the portfolio for wallet ABC123...

AI: [Uses solscan_account_portfolio tool]
    Total Value: $12,345
    SOL: 50.5 ($5,000)
    Tokens: 15
    ...
```

### Without MCP (Context Only)

You can also use the agents without MCP by referencing their CLAUDE.md files:

```
User: Read agents/polymarket/CLAUDE.md and help me build a trading bot
```

The AI will use the documented endpoints, schemas, and patterns.

## Available Agents

| Agent | API | Tools | Status |
|-------|-----|-------|--------|
| [Polymarket](../agents/polymarket/) | Prediction Markets | 50+ | ✅ Ready |
| [Solscan](../agents/solscan/) | Solana Blockchain | 50+ | ✅ Ready |

## Next Steps

- [Architecture Overview](./architecture.md)
- [Creating New Agents](./creating-agents.md)
- [API Reference](./api-reference.md)
