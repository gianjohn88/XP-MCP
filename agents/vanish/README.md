# Vanish Specialist Agent

Specialized AI agent with deep knowledge of Vanish - Privacy/stealth trading on Solana.

## Overview

Vanish provides:

- **Shielded Execution** - Trade without revealing wallet identity
- **One-Time Wallets** - Fresh wallet for each trade
- **Jito Integration** - MEV-protected execution
- **Stealth Liquidity** - Hidden trade routing

## Quick Start

### 1. Get API Key

Get an API key from https://vanish.trade

```bash
export VANISH_API_KEY=your_api_key
```

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "vanish": {
      "command": "npx",
      "args": ["tsx", "agents/vanish/mcp-server/src/index.ts"],
      "env": {
        "VANISH_API_KEY": "your_api_key"
      }
    }
  }
}
```

## Available Tools

### Deposits
| Tool | Description |
|------|-------------|
| `vanish_get_deposit_address` | Get deposit address |
| `vanish_commit_deposit` | Commit deposit |

### Trading
| Tool | Description |
|------|-------------|
| `vanish_get_one_time_wallet` | Get one-time wallet |
| `vanish_create_trade` | Create shielded trade |
| `vanish_commit_trade` | Commit trade |

### Withdrawals
| Tool | Description |
|------|-------------|
| `vanish_create_withdrawal` | Create withdrawal |
| `vanish_commit_withdrawal` | Commit withdrawal |

### Account
| Tool | Description |
|------|-------------|
| `vanish_get_balances` | Get shielded balances |
| `vanish_get_positions` | Get token positions |
| `vanish_get_trade_history` | Get trade history |

### Utility
| Tool | Description |
|------|-------------|
| `vanish_health_check` | Check API health |

## Trading Flows

### Deposit Flow
1. Get deposit address for token
2. Send tokens to deposit address
3. Wait for confirmation
4. Commit deposit

### Trade Flow
1. Get one-time wallet
2. Build swap transaction
3. Create shielded trade
4. Execute (Jito or standard)
5. Commit trade

### Withdrawal Flow
1. Create withdrawal request
2. Sign and submit
3. Commit withdrawal

## Example Usage

### Shielded Trade
```
User: I want to swap 1 SOL privately

AI: [Uses vanish_get_one_time_wallet]
    One-time wallet: ABC123...
    
    [Uses vanish_create_trade]
    Trade ID: trade_xyz
    Status: executing
    Expected output: 150 USDC
    
    [Uses vanish_commit_trade]
    Trade committed successfully
```

### Check Balances
```
User: What's my shielded balance?

AI: [Uses vanish_get_balances]
    Shielded Balances:
    - SOL: 5.5 ($825)
    - USDC: 500 ($500)
    Total: $1,325
```

## Resources

- [API Documentation](https://core.vanish.trade/start/introduction)
- [Integration Guide](https://core.vanish.trade/guide/integration)
- [Website](https://vanish.trade)
