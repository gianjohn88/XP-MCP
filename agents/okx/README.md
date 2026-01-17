# OKX Specialist Agent

Specialized AI agent with deep knowledge of OKX - a leading cryptocurrency exchange.

## Overview

OKX provides:

- **Unified Trading** - Spot, Margin, Perpetuals, Futures, Options
- **Market Data** - Real-time prices, orderbooks, trades
- **Position Management** - Leverage, TP/SL, positions
- **Account Management** - Balances, history

## Quick Start

### 1. Get API Keys

1. Log in to OKX
2. Go to API Management
3. Create new API key
4. Set permissions and passphrase

```bash
export OKX_API_KEY=your_api_key
export OKX_SECRET_KEY=your_secret_key
export OKX_PASSPHRASE=your_passphrase
export OKX_DEMO=false  # Set to true for demo trading
```

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "okx": {
      "command": "npx",
      "args": ["tsx", "agents/okx/mcp-server/src/index.ts"],
      "env": {
        "OKX_API_KEY": "your_api_key",
        "OKX_SECRET_KEY": "your_secret_key",
        "OKX_PASSPHRASE": "your_passphrase"
      }
    }
  }
}
```

## Available Tools

### Market Data (Public)
| Tool | Description |
|------|-------------|
| `okx_get_instruments` | Get instrument specs |
| `okx_get_orderbook` | Get order book |
| `okx_get_ticker` | Get ticker |
| `okx_get_tickers` | Get all tickers |
| `okx_get_trades` | Get recent trades |
| `okx_get_candles` | Get candlestick data |
| `okx_get_funding_rate` | Get funding rate |

### Trading (Authenticated)
| Tool | Description |
|------|-------------|
| `okx_create_order` | Place order |
| `okx_cancel_order` | Cancel order |
| `okx_cancel_all_orders` | Cancel all orders |
| `okx_amend_order` | Modify order |
| `okx_get_order` | Get order details |
| `okx_get_open_orders` | Get open orders |
| `okx_get_order_history` | Get order history |

### Account (Authenticated)
| Tool | Description |
|------|-------------|
| `okx_get_balance` | Get balance |
| `okx_get_positions` | Get positions |
| `okx_set_leverage` | Set leverage |

## Instrument Types

| Type | Description |
|------|-------------|
| `SPOT` | Spot trading |
| `MARGIN` | Margin trading |
| `SWAP` | Perpetual swaps |
| `FUTURES` | Delivery futures |
| `OPTION` | Options |

## Example Usage

### Get Price
```
User: What's the BTC price on OKX?

AI: [Uses okx_get_ticker]
    BTC-USDT: $67,234.50
    24h Change: +2.5%
    Volume: 12,345 BTC
```

### Open Long Position
```
User: Open a 10x long on BTC perpetual

AI: [Uses okx_set_leverage]
    Leverage set to 10x
    
    [Uses okx_create_order]
    Order placed:
    - Instrument: BTC-USDT-SWAP
    - Side: Buy
    - Position: Long
    - Type: Market
```

### Check Position
```
User: What's my BTC position?

AI: [Uses okx_get_positions]
    BTC-USDT-SWAP Position:
    - Side: Long
    - Size: 1 contract
    - Entry: $67,000
    - Mark: $67,234
    - PnL: +$234 (+0.35%)
```

## Resources

- [API Documentation](https://www.okx.com/docs-v5/en/)
- [Demo Trading](https://www.okx.com) (enable in settings)
- [API Management](https://www.okx.com/account/my-api)
