# Polymarket Specialist Agent

A specialized AI agent category for interacting with [Polymarket](https://polymarket.com) prediction markets. This agent has deep knowledge of Polymarket's APIs, authentication patterns, and trading mechanics.

## 🎯 What This Solves

AI agents typically struggle with APIs because they:
- Hallucinate endpoint URLs and field names
- Don't understand authentication patterns
- Miss rate limits and error handling
- Lack working code examples

This specialist agent solves these problems by providing:
- **Complete API documentation** embedded in context
- **Working code examples** from official SDKs
- **MCP server** for live API access
- **Error reference** with solutions

## 📁 Structure

```
agents/polymarket/
├── CLAUDE.md           # Agent context (API docs, schemas, patterns)
├── README.md           # This file
├── errors.md           # Error reference with solutions
├── mcp-config.json     # MCP server configuration
├── examples/           # Working code examples
│   ├── fetch-markets.ts
│   ├── get-orderbook.ts
│   ├── place-order.ts
│   └── websocket-stream.ts
└── mcp-server/         # MCP server for live API access
    ├── package.json
    ├── tsconfig.json
    └── src/
        └── index.ts
```

## 🚀 Quick Start

### 1. Install MCP Server Dependencies

```bash
cd agents/polymarket/mcp-server
npm install
```

### 2. Configure Cursor/Claude

Add to your Cursor MCP settings (`.cursor/mcp.json`):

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

### 3. Use the Agent

The agent now has access to these tools:
- `polymarket_get_markets` - Discover prediction markets
- `polymarket_get_market` - Get specific market details
- `polymarket_get_orderbook` - View current bids/asks
- `polymarket_get_price` - Get execution prices
- `polymarket_get_midpoint` - Get midpoint prices

## 🔧 Available Tools

### `polymarket_get_markets`
Fetch prediction markets with optional filters.

```
Parameters:
- status: "open" | "resolved" | "closed" (default: "open")
- limit: 1-100 (default: 10)
- category: string (e.g., "politics", "sports")
- query: string (search term)
```

### `polymarket_get_market`
Get detailed information about a specific market.

```
Parameters:
- market_id: string (required)
```

### `polymarket_get_orderbook`
Get current orderbook for a token.

```
Parameters:
- token_id: string (required) - The YES or NO token ID
```

### `polymarket_get_price`
Get execution price for a specific trade size.

```
Parameters:
- token_id: string (required)
- side: "BUY" | "SELL" (required)
- size: number (required) - Number of shares
```

### `polymarket_get_midpoint`
Get the midpoint price (average of best bid/ask).

```
Parameters:
- token_id: string (required)
```

## 📚 Examples

### Fetch Open Markets
```typescript
// Using the MCP tool
const markets = await polymarket_get_markets({ 
  status: "open", 
  limit: 5,
  query: "election"
});
```

### Check Orderbook Liquidity
```typescript
// Get orderbook for a YES token
const orderbook = await polymarket_get_orderbook({
  token_id: "71321045679252212594626385532706912750332728571942532289631379312455583992563"
});

// Returns: bids, asks, spread, best prices
```

### Estimate Trade Cost
```typescript
// How much to buy 100 shares?
const price = await polymarket_get_price({
  token_id: "...",
  side: "BUY",
  size: 100
});

// Returns: price_per_share, total_cost
```

## 🔐 Authentication (For Trading)

The MCP server provides **read-only** access. For trading, you need:

1. API credentials from https://polymarket.com/settings/api
2. Set environment variables:
   ```bash
   export POLYMARKET_API_KEY="your-key"
   export POLYMARKET_API_SECRET="your-secret"
   export POLYMARKET_API_PASSPHRASE="your-passphrase"
   ```
3. Use the official SDK examples in `examples/place-order.ts`

## 🌐 API Reference

### Gamma API (Market Discovery)
- Base URL: `https://gamma-api.polymarket.com`
- No authentication required
- Rate limit: 100 req/min

### CLOB API (Trading)
- Base URL: `https://clob.polymarket.com`
- Public endpoints (orderbook, prices): No auth
- Trading endpoints: Requires HMAC signature
- Rate limit: 300 req/min (authenticated)

### WebSocket (Real-Time)
- URL: `wss://ws-subscriptions-clob.polymarket.com/ws`
- Channels: `book`, `trades`, `price_change`

## 📖 Resources

- [Polymarket Docs](https://docs.polymarket.com)
- [TypeScript Client](https://github.com/Polymarket/clob-client)
- [Python Client](https://github.com/Polymarket/py-clob-client)
- [Examples](https://github.com/Polymarket/examples)
- [Subgraph](https://github.com/Polymarket/polymarket-subgraph)

## 🐛 Troubleshooting

See `errors.md` for common errors and solutions.

### Common Issues

**"Market not found"**
- Verify market ID is correct
- Market may have been resolved/closed

**"Invalid token_id"**
- Get token IDs from market data, don't hardcode
- Each market has YES and NO tokens with different IDs

**"Rate limited"**
- Implement exponential backoff
- Cache responses where possible

**"Signature invalid"**
- Check timestamp is current (within 30s)
- Verify HMAC calculation
- Ensure all headers are present
