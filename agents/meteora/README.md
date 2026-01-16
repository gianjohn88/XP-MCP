# Meteora DLMM Specialist Agent

Specialized AI agent with deep knowledge of Meteora DLMM - Dynamic Liquidity Market Maker on Solana.

## Overview

Meteora DLMM provides:

- **Concentrated Liquidity** - Liquidity in discrete price bins
- **Dynamic Fees** - Fees adjust based on volatility
- **Multiple Strategies** - Spot, Curve, Bid-Ask shapes
- **Pool Analytics** - Volume, TVL, APR tracking

## Quick Start

### Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "meteora": {
      "command": "npx",
      "args": ["tsx", "agents/meteora/mcp-server/src/index.ts"]
    }
  }
}
```

No API key required.

## Available Tools

### Protocol
| Tool | Description |
|------|-------------|
| `meteora_get_protocol_metrics` | Get protocol-wide metrics |

### Pairs
| Tool | Description |
|------|-------------|
| `meteora_get_all_pairs` | Get all DLMM pairs |
| `meteora_get_pairs_by_group` | Get pairs by category |
| `meteora_get_pair` | Get specific pair details |

### Analytics
| Tool | Description |
|------|-------------|
| `meteora_get_pair_fee_history` | Get fee history |
| `meteora_get_pair_volume` | Get volume history |
| `meteora_get_pair_tvl` | Get TVL history |
| `meteora_get_swap_history` | Get swap history |

### Positions
| Tool | Description |
|------|-------------|
| `meteora_get_position` | Get position details |
| `meteora_get_position_fees` | Get claimable fees |
| `meteora_get_position_rewards` | Get claimable rewards |
| `meteora_get_wallet_earnings` | Get wallet earnings |

### Utility
| Tool | Description |
|------|-------------|
| `meteora_health_check` | Check API health |

## Liquidity Shapes

| Shape | Description | Best For |
|-------|-------------|----------|
| **Spot** | Uniform distribution | Stable pairs |
| **Curve** | Bell curve around price | Volatile pairs |
| **Bid-Ask** | Concentrated at edges | Market making |

## Example Usage

### Get Top Pools
```
User: What are the best DLMM pools on Meteora?

AI: [Uses meteora_get_all_pairs]
    Top pools by TVL:
    1. SOL-USDC: TVL $50M, APR 15.2%
    2. SOL-USDT: TVL $30M, APR 12.1%
    3. JUP-SOL: TVL $10M, APR 25.5%
```

### Check Position
```
User: How much have I earned in my position?

AI: [Uses meteora_get_position_fees]
    Unclaimed fees:
    - Token X: 0.5 SOL
    - Token Y: 75 USDC
    
    [Uses meteora_get_position_rewards]
    Unclaimed rewards: 100 MET
```

## Resources

- [API Documentation](https://docs.meteora.ag/api-reference/dlmm/overview)
- [SDK Guide](https://docs.meteora.ag/developer-guide/guides/dlmm/overview)
- [Website](https://meteora.ag)
