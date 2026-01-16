# Sol Incinerator Specialist Agent

Specialized AI agent with deep knowledge of Sol Incinerator - Solana wallet cleanup tool.

## Overview

Sol Incinerator provides:

- **Token Burning** - Destroy unwanted SPL tokens
- **NFT Burning** - Burn NFTs (standard, editions, pNFTs)
- **Account Closing** - Close empty token accounts
- **SOL Reclaiming** - Recover rent from closed accounts

## Quick Start

### 1. Get API Key (Optional)

Contact Sol Incinerator for API access. Status endpoint works without auth.

```bash
export INCINERATOR_API_KEY=your_api_key
```

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "sol-incinerator": {
      "command": "npx",
      "args": ["tsx", "agents/sol-incinerator/mcp-server/src/index.ts"],
      "env": {
        "INCINERATOR_API_KEY": "your_api_key"
      }
    }
  }
}
```

## Available Tools

### Burning
| Tool | Description |
|------|-------------|
| `incinerator_burn` | Burn token or NFT |
| `incinerator_burn_preview` | Preview burn operation |
| `incinerator_burn_instructions` | Get burn instructions |

### Closing
| Tool | Description |
|------|-------------|
| `incinerator_close` | Close empty account |
| `incinerator_close_instructions` | Get close instructions |

### Batch Operations
| Tool | Description |
|------|-------------|
| `incinerator_batch_close_all` | Close all empty accounts |
| `incinerator_batch_close_all_preview` | Preview batch close |
| `incinerator_batch_close_all_instructions` | Get batch instructions |

### Utility
| Tool | Description |
|------|-------------|
| `incinerator_status` | Check API status |
| `incinerator_health_check` | Check API health |

## Supported Asset Types

| Type | Supported |
|------|-----------|
| SPL Token | ✅ |
| Token-2022 | ✅ |
| NFT | ✅ |
| pNFT | ✅ |
| Edition | ✅ |
| cNFT | ❌ |
| OCP | ❌ |

## ⚠️ Safety Warning

**Burning is IRREVERSIBLE!** Always:
1. Preview before burning
2. Check asset value
3. Verify asset ID
4. Confirm intent

## Example Usage

### Clean Up Wallet
```
User: Clean up my wallet and reclaim SOL

AI: [Uses incinerator_batch_close_all_preview]
    Found 15 empty token accounts
    Estimated reclaim: 0.0305 SOL
    Transactions needed: 1
    
    [Uses incinerator_batch_close_all]
    Transaction ready to sign
    Sign to reclaim 0.0305 SOL
```

### Burn Unwanted Token
```
User: Burn this spam token: ABC123...

AI: [Uses incinerator_burn_preview]
    Asset type: SPL Token
    Estimated reclaim: 0.00203 SOL
    Fee: 0.00001 SOL
    Net reclaim: 0.00202 SOL
    
    ⚠️ WARNING: Burning is irreversible!
    Confirm to proceed?
    
    [Uses incinerator_burn]
    Transaction ready to sign
```

## Common Rent Values

| Account Type | Rent (SOL) |
|--------------|------------|
| Token Account | ~0.00203 |
| Mint Account | ~0.00145 |
| Metadata | ~0.00561 |
| Master Edition | ~0.00168 |

## Resources

- [API Documentation](https://docs.sol-incinerator.com/api)
- [Tool Guide](https://docs.sol-incinerator.com/tool-guide)
- [Website](https://sol-incinerator.com)
