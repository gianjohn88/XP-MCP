# Coinbase Exchange Specialist Agent

Specialized AI agent with deep knowledge of Coinbase Exchange - a professional cryptocurrency trading platform.

## Overview

Coinbase Exchange provides:

- **Market Data** - Real-time prices, orderbooks, trades
- **Trading** - Order placement and management
- **Account Management** - Balances, history, holds
- **WebSocket Feeds** - Real-time data streams

## Quick Start

### 1. Get API Keys

1. Log in to Coinbase Exchange
2. Go to API Settings
3. Create new API key
4. Set permissions (View, Trade)
5. Save passphrase securely

```bash
export COINBASE_API_KEY=your_api_key
export COINBASE_API_SECRET=your_secret
export COINBASE_PASSPHRASE=your_passphrase
export COINBASE_SANDBOX=false  # Set to true for sandbox
```

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "coinbase": {
      "command": "npx",
      "args": ["tsx", "agents/coinbase/mcp-server/src/index.ts"],
      "env": {
        "COINBASE_API_KEY": "your_api_key",
        "COINBASE_API_SECRET": "your_secret",
        "COINBASE_PASSPHRASE": "your_passphrase"
      }
    }
  }
}
```

## Available Tools

### Market Data (Public)
| Tool | Description |
|------|-------------|
| `coinbase_get_products` | Get all trading pairs |
| `coinbase_get_product` | Get product details |
| `coinbase_get_product_book` | Get order book |
| `coinbase_get_product_ticker` | Get ticker |
| `coinbase_get_product_trades` | Get recent trades |
| `coinbase_get_product_candles` | Get candlestick data |
| `coinbase_get_product_stats` | Get 24hr stats |

### Trading (Authenticated)
| Tool | Description |
|------|-------------|
| `coinbase_create_order` | Place order |
| `coinbase_cancel_order` | Cancel order |
| `coinbase_cancel_all_orders` | Cancel all orders |
| `coinbase_get_orders` | Get orders |
| `coinbase_get_order` | Get order details |
| `coinbase_get_fills` | Get fills/trades |

### Account (Authenticated)
| Tool | Description |
|------|-------------|
| `coinbase_get_accounts` | Get all accounts |
| `coinbase_get_account` | Get account details |
| `coinbase_get_account_history` | Get account history |
| `coinbase_get_account_holds` | Get account holds |

## Example Usage

### Get Price
```
User: What's the BTC price on Coinbase?

AI: [Uses coinbase_get_product_ticker]
    BTC-USD: $67,234.50
    Bid: $67,230.00
    Ask: $67,235.00
    Volume: 12,345 BTC
```

### Place Limit Order
```
User: Buy 0.01 BTC at $65,000

AI: [Uses coinbase_create_order]
    Order placed:
    - Product: BTC-USD
    - Side: Buy
    - Type: Limit
    - Size: 0.01 BTC
    - Price: $65,000
    - Status: Open
```

### Check Balances
```
User: What are my balances?

AI: [Uses coinbase_get_accounts]
    USD: $10,000.00 (available: $9,500.00)
    BTC: 0.5 BTC (available: 0.5 BTC)
    ETH: 2.0 ETH (available: 2.0 ETH)
```

## Resources

- [API Documentation](https://docs.cdp.coinbase.com/exchange/docs/welcome)
- [Sandbox](https://public.sandbox.exchange.coinbase.com)
- [Status Page](https://status.exchange.coinbase.com)
