# Bybit Specialist Agent

Specialized AI agent with deep knowledge of Bybit - a leading cryptocurrency derivatives exchange.

## Overview

Bybit provides:

- **Unified Trading** - Spot, Perpetuals, Futures, Options
- **Market Data** - Real-time prices, orderbooks, trades
- **Position Management** - Leverage, TP/SL, positions
- **Account Management** - Balances, fees, history

## Quick Start

### 1. Get API Keys

1. Log in to Bybit
2. Go to API Management
3. Create new API key
4. Enable required permissions

```bash
export BYBIT_API_KEY=your_api_key
export BYBIT_SECRET_KEY=your_secret_key
export BYBIT_TESTNET=false  # Set to true for testnet
```

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "bybit": {
      "command": "npx",
      "args": ["tsx", "agents/bybit/mcp-server/src/index.ts"],
      "env": {
        "BYBIT_API_KEY": "your_api_key",
        "BYBIT_SECRET_KEY": "your_secret_key"
      }
    }
  }
}
```

## Available Tools

### Market Data (Public)
| Tool | Description |
|------|-------------|
| `bybit_get_instruments` | Get instrument specs |
| `bybit_get_orderbook` | Get order book |
| `bybit_get_tickers` | Get ticker info |
| `bybit_get_klines` | Get candlestick data |
| `bybit_get_trades` | Get recent trades |
| `bybit_get_funding_rate` | Get funding rate |

### Trading (Authenticated)
| Tool | Description |
|------|-------------|
| `bybit_create_order` | Place order |
| `bybit_amend_order` | Modify order |
| `bybit_cancel_order` | Cancel order |
| `bybit_cancel_all_orders` | Cancel all orders |
| `bybit_get_open_orders` | Get open orders |
| `bybit_get_order_history` | Get order history |

### Position (Authenticated)
| Tool | Description |
|------|-------------|
| `bybit_get_positions` | Get positions |
| `bybit_set_leverage` | Set leverage |
| `bybit_set_trading_stop` | Set TP/SL |

### Account (Authenticated)
| Tool | Description |
|------|-------------|
| `bybit_get_wallet_balance` | Get balance |
| `bybit_get_fee_rate` | Get fee rates |

## Product Categories

| Category | Description |
|----------|-------------|
| `spot` | Spot trading |
| `linear` | USDT perpetuals |
| `inverse` | Coin perpetuals |
| `option` | USDC options |

## Example Usage

### Get Price
```
User: What's the BTC perpetual price?

AI: [Uses bybit_get_tickers]
    BTCUSDT: $67,234.50
    24h Change: +2.5%
    Funding Rate: 0.01%
```

### Open Long Position
```
User: Open a 10x long on BTC with 0.01 BTC

AI: [Uses bybit_set_leverage]
    Leverage set to 10x
    
    [Uses bybit_create_order]
    Order placed:
    - Symbol: BTCUSDT
    - Side: Buy
    - Quantity: 0.01
    - Type: Market
```

### Check Position
```
User: What's my BTC position?

AI: [Uses bybit_get_positions]
    BTCUSDT Position:
    - Side: Buy (Long)
    - Size: 0.01 BTC
    - Entry: $67,000
    - Mark: $67,234
    - PnL: +$2.34
```

## Resources

- [API Documentation](https://bybit-exchange.github.io/docs/v5/intro)
- [Testnet](https://testnet.bybit.com)
- [API Management](https://www.bybit.com/app/user/api-management)
