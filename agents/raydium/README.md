# Raydium Specialist Agent

Specialized AI agent with deep knowledge of Raydium - Solana's leading AMM and liquidity protocol.

## Overview

Raydium provides:

- **Trade API** - Swap tokens with optimal routing
- **Pool APIs** - Access AMM, CLMM, and CPMM pool data
- **Token APIs** - Token metadata and prices
- **Liquidity APIs** - Add/remove liquidity from pools

## Quick Start

### 1. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "raydium": {
      "command": "npx",
      "args": ["tsx", "agents/raydium/mcp-server/src/index.ts"],
      "env": {
        "RAYDIUM_USE_DEVNET": "false"
      }
    }
  }
}
```

No API key required for public endpoints.

## Available Tools

### Trade/Swap
| Tool | Description |
|------|-------------|
| `raydium_swap_quote_in` | Get quote for exact input |
| `raydium_swap_quote_out` | Get quote for exact output |
| `raydium_swap_transaction` | Build swap transaction |
| `raydium_get_priority_fee` | Get recommended priority fee |

### Pools
| Tool | Description |
|------|-------------|
| `raydium_get_pools` | List all pools |
| `raydium_get_pool_by_id` | Get pool details |
| `raydium_get_pool_by_mints` | Find pool by token pair |
| `raydium_get_clmm_pools` | Get CLMM pools |
| `raydium_get_amm_pools` | Get AMM v4 pools |
| `raydium_get_cpmm_pools` | Get CPMM pools |

### Tokens
| Tool | Description |
|------|-------------|
| `raydium_get_token_list` | Get all tokens |
| `raydium_get_token_info` | Get token metadata |
| `raydium_get_token_price` | Get token prices |

### Utility
| Tool | Description |
|------|-------------|
| `raydium_health_check` | Check API health |

## Pool Types

| Type | Description | Best For |
|------|-------------|----------|
| **Standard (AMM v4)** | Classic constant-product AMM | Simple swaps |
| **Concentrated (CLMM)** | Concentrated liquidity | Higher efficiency |
| **CPMM** | Constant product (Anchor) | Newer pools |

## Example Usage

### Get Swap Quote
```
User: How much USDC can I get for 1 SOL on Raydium?

AI: [Uses raydium_swap_quote_in]
    Input: 1 SOL
    Output: ~150.25 USDC
    Price Impact: 0.01%
    Route: SOL → USDC via CLMM pool
```

### Find Best Pool
```
User: What's the best SOL/USDC pool on Raydium?

AI: [Uses raydium_get_pool_by_mints]
    Found 3 pools:
    1. CLMM Pool - TVL: $50M, APR: 15.2%
    2. AMM v4 Pool - TVL: $30M, APR: 12.1%
    3. CPMM Pool - TVL: $10M, APR: 10.5%
```

## Common Tokens

| Token | Address | Decimals |
|-------|---------|----------|
| SOL | `So11111111111111111111111111111111111111112` | 9 |
| USDC | `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v` | 6 |
| RAY | `4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R` | 6 |

## Resources

- [API Documentation](https://docs.raydium.io/raydium/for-developers/api)
- [SDK](https://github.com/raydium-io/raydium-sdk-V2)
- [Website](https://raydium.io)
