# Helius Specialist Agent

Specialized AI agent with deep knowledge of Helius Solana APIs.

## Overview

Helius provides the most powerful APIs for Solana development:

- **DAS (Digital Asset Standard)** - NFTs, tokens, compressed NFTs
- **Enhanced Transactions** - Human-readable parsed transactions
- **RPC Enhanced Methods** - Priority fees, smart transactions
- **Webhooks** - Real-time event subscriptions

## Quick Start

### 1. Get API Key

1. Go to https://dashboard.helius.dev
2. Sign up and create a project
3. Copy your API key

### 2. Set Environment Variable

```bash
export HELIUS_API_KEY=your_api_key
```

### 3. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "helius": {
      "command": "npx",
      "args": ["tsx", "agents/helius/mcp-server/src/index.ts"],
      "env": {
        "HELIUS_API_KEY": "your_api_key"
      }
    }
  }
}
```

## Available Tools

### DAS (Digital Asset Standard)
| Tool | Description |
|------|-------------|
| `helius_get_asset` | Get asset by ID |
| `helius_get_asset_batch` | Get multiple assets |
| `helius_get_assets_by_owner` | Get assets owned by address |
| `helius_get_assets_by_creator` | Get assets by creator |
| `helius_get_assets_by_authority` | Get assets by authority |
| `helius_get_assets_by_group` | Get assets in collection |
| `helius_search_assets` | Search with filters |
| `helius_get_asset_proof` | Get cNFT merkle proof |
| `helius_get_token_accounts` | Get token accounts |

### Enhanced Transactions
| Tool | Description |
|------|-------------|
| `helius_parse_transactions` | Parse signatures to human-readable |
| `helius_get_parsed_transaction_history` | Get parsed history for address |

### RPC Enhanced
| Tool | Description |
|------|-------------|
| `helius_get_priority_fee_estimate` | Get priority fee estimate |
| `helius_get_transactions_for_address` | Full transaction history |

### Webhooks
| Tool | Description |
|------|-------------|
| `helius_create_webhook` | Create webhook subscription |
| `helius_get_all_webhooks` | List all webhooks |
| `helius_edit_webhook` | Update webhook |
| `helius_delete_webhook` | Delete webhook |

## Example Usage

### Get All NFTs for Wallet
```
User: Show me all NFTs owned by wallet ABC123...

AI: [Uses helius_get_assets_by_owner]
    Found 25 NFTs:
    1. DeGod #1234 (DeGods collection)
    2. SMB #5678 (SMB Gen2 collection)
    ...
```

### Parse Transaction
```
User: What happened in transaction XYZ...?

AI: [Uses helius_parse_transactions]
    Transaction Type: SWAP
    Source: Jupiter
    Description: Swapped 1 SOL for 150 USDC
    Fee: 0.000005 SOL
```

### Create Webhook
```
User: Set up a webhook to track NFT sales for my collection

AI: [Uses helius_create_webhook]
    Created webhook:
    - ID: webhook_123
    - URL: https://your-server.com/webhook
    - Types: NFT_SALE
    - Addresses: [collection_address]
```

## Resources

- [Helius SDK](https://github.com/helius-labs/helius-sdk)
- [API Documentation](https://docs.helius.dev)
- [Dashboard](https://dashboard.helius.dev)
- [Status Page](https://status.helius.dev)

## Rate Limits

| Plan | RPC/sec | API/sec | Webhooks |
|------|---------|---------|----------|
| Free | 10 | 10 | 2 |
| Developer | 50 | 50 | 10 |
| Business | 200 | 200 | 100 |
| Professional | 500 | 500 | Unlimited |
