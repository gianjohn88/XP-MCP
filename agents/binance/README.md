# Binance Specialist Agent

Specialized AI agent with deep knowledge of Binance - the world's largest cryptocurrency exchange.

## Overview

Binance provides:

- **Spot Trading** - Buy/sell cryptocurrencies
- **Market Data** - Real-time prices, orderbooks, trades
- **Account Management** - Balances, orders, trade history
- **WebSocket Streams** - Real-time market and user data

## Quick Start

### 1. Get API Keys

1. Log in to Binance
2. Go to API Management
3. Create new API key
4. Enable Spot Trading permission

```bash
export BINANCE_API_KEY=your_api_key
export BINANCE_SECRET_KEY=your_secret_key
export BINANCE_TESTNET=false  # Set to true for testnet
```

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "binance": {
      "command": "npx",
      "args": ["tsx", "agents/binance/mcp-server/src/index.ts"],
      "env": {
        "BINANCE_API_KEY": "your_api_key",
        "BINANCE_SECRET_KEY": "your_secret_key"
      }
    }
  }
}
```

## Available Tools

### Market Data (Public)
| Tool | Description |
|------|-------------|
| `binance_get_exchange_info` | Get trading rules and symbols |
| `binance_get_orderbook` | Get order book depth |
| `binance_get_trades` | Get recent trades |
| `binance_get_klines` | Get candlestick data |
| `binance_get_ticker_24h` | Get 24h statistics |
| `binance_get_ticker_price` | Get current price |
| `binance_get_avg_price` | Get average price |

### Trading (Authenticated)
| Tool | Description |
|------|-------------|
| `binance_create_order` | Place new order |
| `binance_cancel_order` | Cancel order |
| `binance_cancel_all_orders` | Cancel all orders |
| `binance_get_order` | Get order status |
| `binance_get_open_orders` | Get open orders |
| `binance_get_all_orders` | Get order history |

### Account (Authenticated)
| Tool | Description |
|------|-------------|
| `binance_get_account` | Get account info |
| `binance_get_my_trades` | Get trade history |

### Utility
| Tool | Description |
|------|-------------|
| `binance_ping` | Test connectivity |
| `binance_get_server_time` | Get server time |
| `binance_health_check` | Check API health |

## Order Types

| Type | Description |
|------|-------------|
| LIMIT | Buy/sell at specific price |
| MARKET | Buy/sell at market price |
| STOP_LOSS | Market order at stop price |
| STOP_LOSS_LIMIT | Limit order at stop price |
| TAKE_PROFIT | Market order at target price |
| TAKE_PROFIT_LIMIT | Limit order at target price |

## Example Usage

### Get Price
```
User: What's the current BTC price?

AI: [Uses binance_get_ticker_price]
    BTC/USDT: $67,234.50
```

### Place Order
```
User: Buy 0.01 BTC at $65,000

AI: [Uses binance_create_order]
    Order placed:
    - Order ID: 12345678
    - Symbol: BTCUSDT
    - Side: BUY
    - Type: LIMIT
    - Quantity: 0.01
    - Price: $65,000
    - Status: NEW
```

### Check Balance
```
User: What's my BTC balance?

AI: [Uses binance_get_account]
    BTC Balance:
    - Free: 0.5 BTC
    - Locked: 0.01 BTC (in orders)
```

## Rate Limits

| Type | Limit |
|------|-------|
| Request Weight | 6000/minute |
| Orders | 100/10 seconds |
| Orders | 200,000/24 hours |

## Resources

- [API Documentation](https://developers.binance.com/docs/binance-spot-api-docs/rest-api)
- [Testnet](https://testnet.binance.vision)
- [API Management](https://www.binance.com/en/my/settings/api-management)
