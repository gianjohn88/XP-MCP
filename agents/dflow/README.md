# DFlow Swap Specialist Agent

Specialized AI agent with deep knowledge of DFlow - Solana DEX aggregator with imperative and declarative swaps.

## Overview

DFlow provides:

- **Imperative Swaps** - Full control over route and execution
- **Declarative Swaps** - Intent-based swaps with better execution
- **Order API** - Unified endpoint for quotes and transactions
- **Token Discovery** - List of supported tokens

## Quick Start

### 1. Get API Key

Get an API key from https://dflow.net

```bash
export DFLOW_API_KEY=your_api_key
```

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "dflow": {
      "command": "npx",
      "args": ["tsx", "agents/dflow/mcp-server/src/index.ts"],
      "env": {
        "DFLOW_API_KEY": "your_api_key"
      }
    }
  }
}
```

## Available Tools

### Imperative Swap
| Tool | Description |
|------|-------------|
| `dflow_get_quote` | Get swap quote with route |
| `dflow_get_swap_transaction` | Get transaction to sign |
| `dflow_get_swap_instructions` | Get instructions for custom tx |

### Order API
| Tool | Description |
|------|-------------|
| `dflow_get_order` | Get quote + transaction in one call |
| `dflow_get_order_status` | Check async order status |

### Declarative Swap
| Tool | Description |
|------|-------------|
| `dflow_submit_intent` | Submit swap intent |
| `dflow_get_intent_status` | Check intent status |

### Token & Venue
| Tool | Description |
|------|-------------|
| `dflow_get_tokens` | Get supported tokens |
| `dflow_get_venues` | Get available DEXes |

### Utility
| Tool | Description |
|------|-------------|
| `dflow_health_check` | Check API health |

## Swap Types

### Imperative Swaps
- Full control over route
- Immediate execution
- Quote is exact price
- Best for simple swaps

### Declarative Swaps
- DFlow finds best execution
- May take time to fill
- Minimum output guaranteed
- Best for large orders

### Order API
- Single call for quote + tx
- Supports sync and async
- Simplified integration

## Example Usage

### Imperative Swap
```
User: Swap 1 SOL to USDC

AI: [Uses dflow_get_quote]
    Quote: 1 SOL → 150.25 USDC
    Price Impact: 0.01%
    
    [Uses dflow_get_swap_transaction]
    Transaction ready to sign
```

### Declarative Swap
```
User: I want to swap 100 SOL but get the best price

AI: [Uses dflow_submit_intent]
    Intent submitted
    Minimum output: 14,500 USDC
    
    [Polls dflow_get_intent_status]
    Status: Filled
    Got: 15,025 USDC
```

## Common Tokens

| Token | Address | Decimals |
|-------|---------|----------|
| SOL | `So11111111111111111111111111111111111111112` | 9 |
| USDC | `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v` | 6 |
| USDT | `Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB` | 6 |
| BONK | `DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263` | 5 |

## Resources

- [API Documentation](https://pond.dflow.net/swap-api-reference/introduction)
- [DFlow Website](https://dflow.net)
