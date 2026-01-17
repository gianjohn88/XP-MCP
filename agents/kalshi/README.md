# Kalshi Specialist Agent

Specialized AI agent with deep knowledge of Kalshi - a regulated event contract exchange.

## Overview

Kalshi provides:

- **Markets** - Event contracts on real-world events
- **Trading** - Buy/sell event contracts
- **Positions** - Track your positions
- **Settlements** - Contract resolution
- **Portfolio** - Account management

## Quick Start

### 1. Get API Credentials

1. Sign up at https://kalshi.com or https://demo.kalshi.co
2. Go to Settings > API Keys
3. Create an API key pair

```bash
export KALSHI_API_KEY_ID=your_api_key_id
export KALSHI_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"
export KALSHI_DEMO=true  # Use demo environment
```

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "kalshi": {
      "command": "npx",
      "args": ["tsx", "agents/kalshi/mcp-server/src/index.ts"],
      "env": {
        "KALSHI_API_KEY_ID": "your_api_key_id",
        "KALSHI_PRIVATE_KEY": "your_private_key",
        "KALSHI_DEMO": "true"
      }
    }
  }
}
```

## Available Tools

### Markets
| Tool | Description |
|------|-------------|
| `kalshi_get_markets` | List markets |
| `kalshi_get_market` | Get market details |
| `kalshi_get_market_orderbook` | Get orderbook |
| `kalshi_get_market_history` | Get price history |
| `kalshi_get_events` | List events |
| `kalshi_get_event` | Get event details |
| `kalshi_get_series` | List series |

### Trading
| Tool | Description |
|------|-------------|
| `kalshi_create_order` | Place an order |
| `kalshi_get_order` | Get order details |
| `kalshi_get_orders` | List orders |
| `kalshi_cancel_order` | Cancel order |
| `kalshi_batch_create_orders` | Place multiple orders |
| `kalshi_batch_cancel_orders` | Cancel multiple orders |

### Account
| Tool | Description |
|------|-------------|
| `kalshi_get_positions` | Get all positions |
| `kalshi_get_balance` | Get account balance |
| `kalshi_get_fills` | Get trade fills |
| `kalshi_get_settlements` | Get settlements |

## Example Usage

### Get Active Markets
```
User: Show me active Bitcoin markets

AI: [Uses kalshi_get_markets]
    Found 5 active BTC markets:
    1. KXBTC-24JAN01-T50000: "BTC above $50K on Jan 1"
       Yes: 65¢ / 67¢
    2. KXBTC-24JAN01-T60000: "BTC above $60K on Jan 1"
       Yes: 42¢ / 44¢
    ...
```

### Place an Order
```
User: Buy 10 Yes contracts at 50 cents

AI: [Uses kalshi_create_order]
    Order placed!
    Order ID: abc123
    Status: resting
    10 contracts @ 50¢
```

### Check Positions
```
User: What are my current positions?

AI: [Uses kalshi_get_positions]
    Your positions:
    1. KXBTC-24JAN01-T50000: 10 Yes contracts
       P&L: +$5.00
    2. KXBTC-24JAN01-T60000: -5 No contracts
       P&L: -$2.50
```

## Pricing

- Prices are in **cents** (1-99)
- Yes price + No price = 100¢
- Example: Yes at 60¢ means No at 40¢

### Profit Calculation
```
Buying Yes at 60¢:
- If Yes wins: Profit = 100¢ - 60¢ = 40¢ per contract
- If No wins: Loss = 60¢ per contract
```

## Order Types

| Type | Description |
|------|-------------|
| `limit` | Execute at specified price or better |
| `market` | Execute immediately at best price |

## Market Types

| Type | Description |
|------|-------------|
| `binary` | Resolves to Yes (100¢) or No (0¢) |
| `scalar` | Resolves to value between floor and cap |

## Resources

- [API Documentation](https://docs.kalshi.com/welcome)
- [API Reference](https://trading-api.readme.io/reference)
- [Demo Environment](https://demo.kalshi.co)
- [Main Site](https://kalshi.com)
