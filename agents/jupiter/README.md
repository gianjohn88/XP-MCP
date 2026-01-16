# Jupiter Swap Specialist Agent

Specialized AI agent with deep knowledge of Jupiter - Solana's leading DEX aggregator.

## Overview

Jupiter aggregates all Solana DEXes to provide:

- **Best swap rates** across all DEXes
- **Optimal routing** through multiple pools
- **Real-time prices** for all tokens
- **Verified token list**

## Quick Start

### 1. Get API Key (Optional)

For production use, get an API key from https://portal.jup.ag

```bash
export JUPITER_API_KEY=your_api_key
```

Without an API key, the free tier (`lite-api.jup.ag`) is used.

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "jupiter": {
      "command": "npx",
      "args": ["tsx", "agents/jupiter/mcp-server/src/index.ts"],
      "env": {
        "JUPITER_API_KEY": "your_api_key"
      }
    }
  }
}
```

## Available Tools

### Quote & Swap
| Tool | Description |
|------|-------------|
| `jupiter_get_quote` | Get swap quote with best route |
| `jupiter_get_swap_transaction` | Get transaction to sign |
| `jupiter_get_swap_instructions` | Get instructions for custom tx |

### Price & Tokens
| Tool | Description |
|------|-------------|
| `jupiter_get_price` | Get token price in USD |
| `jupiter_get_prices` | Get multiple token prices |
| `jupiter_get_token_list` | Get verified token list |
| `jupiter_search_tokens` | Search tokens by name/symbol |
| `jupiter_get_token` | Get token info by mint |

### Utility
| Tool | Description |
|------|-------------|
| `jupiter_get_indexed_route_map` | Get available routes |
| `jupiter_health_check` | Check API health |

## Example Usage

### Get Swap Quote
```
User: How much USDC can I get for 1 SOL?

AI: [Uses jupiter_get_quote]
    Input: 1 SOL
    Output: ~150.25 USDC
    Price Impact: 0.01%
    Route: SOL → USDC via Raydium (100%)
```

### Execute Swap
```
User: Swap 0.5 SOL to USDC

AI: [Uses jupiter_get_quote]
    Quote: 0.5 SOL → 75.12 USDC
    
    [Uses jupiter_get_swap_transaction]
    Transaction ready to sign
    Priority fee: 0.000005 SOL
```

### Get Token Price
```
User: What's the price of BONK?

AI: [Uses jupiter_get_price]
    BONK: $0.00001234
    Confidence: High
```

## Common Tokens

| Token | Address | Decimals |
|-------|---------|----------|
| SOL | `So11111111111111111111111111111111111111112` | 9 |
| USDC | `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v` | 6 |
| USDT | `Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB` | 6 |
| BONK | `DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263` | 5 |
| JUP | `JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN` | 6 |

## Rate Limits

| Tier | Quote/min | Swap/min |
|------|-----------|----------|
| Free | 60 | 30 |
| Starter | 600 | 300 |
| Growth | 3000 | 1500 |
| Pro | 6000 | 3000 |

## Resources

- [Jupiter SDK](https://github.com/jup-ag/jupiter-swap-api-client)
- [API Documentation](https://hub.jup.ag/docs)
- [Developer Portal](https://portal.jup.ag)
- [Status Page](https://status.jup.ag)
