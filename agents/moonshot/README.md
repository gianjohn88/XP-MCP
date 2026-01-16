# Moonshot/Moonit Specialist Agent

Specialized AI agent with deep knowledge of Moonshot/Moonit - Solana's bonding curve token launchpad.

## Overview

Moonit (formerly Moonshot) provides:

- **Bonding Curve Trading** - Buy/sell tokens on bonding curves
- **Token Minting** - Launch new tokens with customizable curves
- **Curve Pricing** - Calculate token prices at any point
- **Graduation** - Migrate liquidity to DEXes

## Quick Start

### 1. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "moonshot": {
      "command": "npx",
      "args": ["tsx", "agents/moonshot/mcp-server/src/index.ts"],
      "env": {
        "SOLANA_RPC_URL": "https://api.mainnet-beta.solana.com",
        "MOONSHOT_ENVIRONMENT": "mainnet"
      }
    }
  }
}
```

## Available Tools

### Token Info
| Tool | Description |
|------|-------------|
| `moonshot_get_token` | Get token info and curve position |
| `moonshot_get_price` | Get current price and market cap |
| `moonshot_get_curve_position` | Get position on bonding curve |

### Trading
| Tool | Description |
|------|-------------|
| `moonshot_get_quote` | Get quote for buy/sell |
| `moonshot_buy` | Buy tokens on curve |
| `moonshot_sell` | Sell tokens on curve |

### Minting
| Tool | Description |
|------|-------------|
| `moonshot_prepare_mint` | Prepare mint transaction |
| `moonshot_submit_mint` | Submit mint transaction |

### Utility
| Tool | Description |
|------|-------------|
| `moonshot_calculate_collateral` | Calculate SOL needed |
| `moonshot_health_check` | Check API health |

## Curve Types

| Type | Description |
|------|-------------|
| **Standard** | Exponential price growth |
| **Flat** | Constant price until graduation |

## Example Usage

### Buy Tokens
```
User: Buy 1 SOL worth of token XYZ

AI: [Uses moonshot_get_token]
    Token: XYZ
    Price: 0.0001 SOL
    Progress: 45%
    
    [Uses moonshot_get_quote]
    Will receive: 10,000 XYZ
    Price impact: 0.5%
    
    [Uses moonshot_buy]
    Transaction ready to sign
```

### Check Token Status
```
User: What's the status of token ABC?

AI: [Uses moonshot_get_token]
    Name: ABC Token
    Price: 0.001 SOL
    Market Cap: 50 SOL
    Progress: 75%
    Graduated: No
```

## Resources

- [Moonit SDK](https://github.com/gomoonit/moonit-sdk)
- [Documentation](https://docs.moon.it)
- [Website](https://moon.it)
