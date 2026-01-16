# Solscan Specialist Agent

A specialized AI agent for interacting with [Solscan](https://solscan.io) - the leading Solana blockchain explorer API.

## 🎯 What This Solves

AI agents typically struggle with blockchain APIs because they:
- Hallucinate endpoint URLs and field names
- Don't understand Solana-specific concepts (lamports, token accounts, etc.)
- Miss pagination and rate limit handling
- Lack working code examples

This specialist agent provides:
- **Complete API documentation** embedded in context
- **Working code examples** for common use cases
- **MCP server** for live API access
- **Error reference** with solutions

## 📁 Structure

```
agents/solscan/
├── CLAUDE.md           # Agent context (API docs, schemas, patterns)
├── README.md           # This file
├── errors.md           # Error reference with solutions
├── examples/           # Working code examples
│   ├── get-portfolio.ts
│   ├── track-wallet.ts
│   └── token-analysis.ts
└── mcp-server/         # MCP server for live API access
    ├── package.json
    ├── tsconfig.json
    └── src/
        └── index.ts
```

## 🚀 Quick Start

### 1. Get API Key

Get your API key from https://pro-api.solscan.io

### 2. Install Dependencies

```bash
cd agents/solscan/mcp-server
npm install
```

### 3. Configure Environment

```bash
export SOLSCAN_API_KEY="your-api-key"
```

### 4. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "solscan": {
      "command": "npx",
      "args": ["tsx", "agents/solscan/mcp-server/src/index.ts"],
      "env": {
        "SOLSCAN_API_KEY": "your-api-key"
      }
    }
  }
}
```

## 🔧 Available Tools (50+)

### Account Tools
- `solscan_account_portfolio` - Get wallet portfolio (SOL, tokens, DeFi positions)
- `solscan_account_transfer` - Get transfer history
- `solscan_account_defi_activities` - Get DeFi activities (swaps, LP, etc.)
- `solscan_account_transactions` - Get transaction history
- `solscan_account_stake` - Get staking info

### Token Tools
- `solscan_token_meta` - Get token metadata (price, market cap, holders)
- `solscan_token_price` - Get current price
- `solscan_token_holders` - Get token holders
- `solscan_token_markets` - Get trading pools
- `solscan_token_trending` - Get trending tokens
- `solscan_token_search` - Search tokens

### Transaction Tools
- `solscan_transaction_detail` - Get transaction details
- `solscan_transaction_decoded` - Get decoded transaction
- `solscan_transaction_last` - Get recent transactions

### NFT Tools
- `solscan_nft_activities` - Get NFT activities
- `solscan_nft_collection_lists` - Get collections
- `solscan_nft_collection_items` - Get collection items

### Market Tools
- `solscan_market_listing` - Get pool listings
- `solscan_market_info` - Get pool details

## 📚 Examples

### Get Wallet Portfolio
```typescript
const portfolio = await solscan_account_portfolio({
  address: 'YourWalletAddress...',
  exclude_low_score_tokens: true
});

console.log(`Total Value: $${portfolio.data.total_value}`);
console.log(`SOL: ${portfolio.data.native_balance.balance}`);
```

### Get Token Info
```typescript
const token = await solscan_token_meta({
  address: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v' // USDC
});

console.log(`${token.data.symbol}: $${token.data.price}`);
console.log(`Market Cap: $${token.data.market_cap}`);
```

### Track Wallet Activity
```typescript
const defi = await solscan_account_defi_activities({
  address: 'WalletAddress...',
  page_size: 20
});

for (const activity of defi.data) {
  console.log(`${activity.activity_type} on ${activity.platform}`);
}
```

## 🔐 Authentication

All Pro API endpoints require an API key in the `token` header:

```typescript
headers: {
  'token': 'YOUR_SOLSCAN_API_KEY'
}
```

## ⚠️ Rate Limits

| Plan | Requests/Second | Requests/Day |
|------|-----------------|--------------|
| Free | 1 | 1,000 |
| Basic | 5 | 50,000 |
| Pro | 20 | 500,000 |

## 📖 Resources

- [Solscan API Docs](https://pro-api.solscan.io/pro-api-docs/v2.0)
- [Solscan Explorer](https://solscan.io)
- [API Dashboard](https://pro-api.solscan.io)

## 🐛 Troubleshooting

See `errors.md` for common errors and solutions.
