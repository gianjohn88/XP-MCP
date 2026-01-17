# Hyperliquid Specialist Agent

Specialized AI agent with deep knowledge of Hyperliquid - a decentralized perpetual exchange.

## Overview

Hyperliquid provides:

- **Perpetual Trading** - Up to 50x leverage
- **On-chain Settlement** - Fully decentralized
- **Market Data** - Real-time prices, orderbooks
- **No KYC** - Wallet-based authentication

## Quick Start

### 1. Setup Wallet

Hyperliquid uses Ethereum wallet signatures for authentication.

```bash
export HYPERLIQUID_WALLET_ADDRESS=0x...
export HYPERLIQUID_PRIVATE_KEY=your_private_key  # For trading
export HYPERLIQUID_TESTNET=false  # Set to true for testnet
```

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "hyperliquid": {
      "command": "npx",
      "args": ["tsx", "agents/hyperliquid/mcp-server/src/index.ts"],
      "env": {
        "HYPERLIQUID_WALLET_ADDRESS": "0x...",
        "HYPERLIQUID_TESTNET": "false"
      }
    }
  }
}
```

## Available Tools

### Market Data (Public)
| Tool | Description |
|------|-------------|
| `hyperliquid_get_meta` | Get exchange metadata |
| `hyperliquid_get_all_mids` | Get all mid prices |
| `hyperliquid_get_l2_book` | Get order book |
| `hyperliquid_get_candles` | Get candlestick data |
| `hyperliquid_get_funding_history` | Get funding rate history |

### Account
| Tool | Description |
|------|-------------|
| `hyperliquid_get_user_state` | Get account state |
| `hyperliquid_get_open_orders` | Get open orders |
| `hyperliquid_get_user_fills` | Get trade history |
| `hyperliquid_get_user_funding` | Get funding payments |
| `hyperliquid_get_user_rate_limit` | Get rate limit status |

### Trading (Requires Wallet Signature)
| Tool | Description |
|------|-------------|
| `hyperliquid_place_order` | Place order |
| `hyperliquid_cancel_order` | Cancel order |
| `hyperliquid_update_leverage` | Update leverage |

## Example Usage

### Get Prices
```
User: What's the BTC price on Hyperliquid?

AI: [Uses hyperliquid_get_all_mids]
    BTC: $67,234.50
    ETH: $3,456.78
    SOL: $123.45
```

### Check Position
```
User: What's my position on Hyperliquid?

AI: [Uses hyperliquid_get_user_state]
    Account Value: $10,234.56
    
    Positions:
    - BTC: Long 0.1 @ $65,000
      PnL: +$223.45 (+3.4%)
      Leverage: 10x Cross
```

### Get Order Book
```
User: Show me the BTC order book

AI: [Uses hyperliquid_get_l2_book]
    BTC Order Book:
    
    Asks:
    $67,250 - 1.5 BTC
    $67,240 - 2.3 BTC
    
    Bids:
    $67,230 - 3.1 BTC
    $67,220 - 1.8 BTC
```

## Trading Notes

Trading operations require EIP-712 wallet signatures. For production trading:

1. Use the official [Python SDK](https://github.com/hyperliquid-dex/hyperliquid-python-sdk)
2. Or implement EIP-712 signing in your application

## Resources

- [API Documentation](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api)
- [Testnet](https://app.hyperliquid-testnet.xyz)
- [Python SDK](https://github.com/hyperliquid-dex/hyperliquid-python-sdk)
