# API Reference

Quick reference for all available tools across agents.

## Polymarket Agent

### Market Discovery

| Tool | Description |
|------|-------------|
| `polymarket_get_markets` | List/search prediction markets |
| `polymarket_get_market` | Get market details by ID |
| `polymarket_search_markets` | Full-text search markets |
| `polymarket_get_events` | List events (groups of markets) |
| `polymarket_get_event` | Get event details |
| `polymarket_get_categories` | List categories |
| `polymarket_get_tags` | List tags |

### Orderbook & Prices

| Tool | Description |
|------|-------------|
| `polymarket_get_orderbook` | Get orderbook for token |
| `polymarket_get_orderbooks` | Batch get orderbooks |
| `polymarket_get_price` | Get execution price for size |
| `polymarket_get_prices` | Batch get prices |
| `polymarket_get_midpoint` | Get midpoint price |
| `polymarket_get_spread` | Get bid-ask spread |
| `polymarket_get_last_trade` | Get last trade |

### Trading (Authenticated)

| Tool | Description |
|------|-------------|
| `polymarket_create_order` | Create new order |
| `polymarket_cancel_order` | Cancel order |
| `polymarket_cancel_all` | Cancel all orders |
| `polymarket_get_order` | Get order details |
| `polymarket_get_orders` | List orders |
| `polymarket_get_trades` | List trades |

### Positions & History

| Tool | Description |
|------|-------------|
| `polymarket_get_positions` | Get positions |
| `polymarket_get_balance` | Get USDC balance |
| `polymarket_get_trade_history` | Get trade history |
| `polymarket_get_profit_loss` | Get P&L analytics |

### Historical Data

| Tool | Description |
|------|-------------|
| `polymarket_get_price_history` | Price history |
| `polymarket_get_volume_history` | Volume history |
| `polymarket_get_liquidity_history` | Liquidity history |

---

## Solscan Agent

### Account APIs

| Tool | Description |
|------|-------------|
| `solscan_account_detail` | Get account details |
| `solscan_account_decoded` | Get decoded account data |
| `solscan_account_transfer` | Get transfers |
| `solscan_account_defi_activities` | Get DeFi activities |
| `solscan_account_balance_change` | Get balance changes |
| `solscan_account_transactions` | Get transactions |
| `solscan_account_portfolio` | Get full portfolio |
| `solscan_account_token_accounts` | Get token accounts |
| `solscan_account_stake` | Get staking info |
| `solscan_account_metadata` | Get account metadata |

### Token APIs

| Tool | Description |
|------|-------------|
| `solscan_token_transfer` | Get token transfers |
| `solscan_token_defi_activities` | Get token DeFi activities |
| `solscan_token_markets` | Get token markets/pools |
| `solscan_token_meta` | Get token metadata |
| `solscan_token_meta_multi` | Batch get metadata |
| `solscan_token_price` | Get token price |
| `solscan_token_price_multi` | Batch get prices |
| `solscan_token_holders` | Get token holders |
| `solscan_token_list` | Get token list |
| `solscan_token_top` | Get top tokens |
| `solscan_token_trending` | Get trending tokens |
| `solscan_token_latest` | Get new tokens |
| `solscan_token_historical_data` | Get price history |
| `solscan_token_search` | Search tokens |

### NFT APIs

| Tool | Description |
|------|-------------|
| `solscan_nft_new` | Get new NFTs |
| `solscan_nft_activities` | Get NFT activities |
| `solscan_nft_collection_lists` | Get collections |
| `solscan_nft_collection_items` | Get collection items |

### Transaction APIs

| Tool | Description |
|------|-------------|
| `solscan_transaction_last` | Get recent transactions |
| `solscan_transaction_detail` | Get transaction details |
| `solscan_transaction_detail_multi` | Batch get details |
| `solscan_transaction_decoded` | Get decoded transaction |
| `solscan_transaction_fees` | Get transaction fees |

### Block APIs

| Tool | Description |
|------|-------------|
| `solscan_block_last` | Get recent blocks |
| `solscan_block_transactions` | Get block transactions |
| `solscan_block_detail` | Get block details |

### Market APIs

| Tool | Description |
|------|-------------|
| `solscan_market_listing` | Get pool listings |
| `solscan_market_info` | Get pool info |
| `solscan_market_historical` | Get historical data |

### Program APIs

| Tool | Description |
|------|-------------|
| `solscan_program_list` | Get program list |
| `solscan_program_popular` | Get popular programs |
| `solscan_program_analytics` | Get program analytics |

### Utility

| Tool | Description |
|------|-------------|
| `solscan_monitor_usage` | Get API usage stats |
| `solscan_chain_info` | Get chain info |
| `solscan_health_check` | Check API health |

### Public API (No Auth Required)

These tools use the free public API. Rate limit: 150 req/30s, 100k/day.

| Tool | Description |
|------|-------------|
| `solscan_public_block_last` | Get last N blocks |
| `solscan_public_block_detail` | Get block by slot |
| `solscan_public_transaction_last` | Get last N transactions |
| `solscan_public_transaction_detail` | Get transaction by signature |
| `solscan_public_account_info` | Get account info |
| `solscan_public_account_tokens` | Get token accounts |
| `solscan_public_account_transactions` | Get account transactions |
| `solscan_public_account_spl_transfers` | Get SPL transfers |
| `solscan_public_account_sol_transfers` | Get SOL transfers |
| `solscan_public_token_holders` | Get token holders |
| `solscan_public_token_meta` | Get token metadata |
| `solscan_public_market_token` | Get market info |
| `solscan_public_chain_info` | Get chain stats |

---

## Common Parameters

### Pagination

Most list endpoints support:

| Parameter | Type | Description |
|-----------|------|-------------|
| `page` | number | Page number (1-indexed) |
| `page_size` | number | Items per page (max: 100) |
| `sort_by` | string | Field to sort by |
| `sort_order` | string | "asc" or "desc" |

### Time Filters

| Parameter | Type | Description |
|-----------|------|-------------|
| `from_time` | number | Start timestamp (Unix) |
| `to_time` | number | End timestamp (Unix) |
| `time_range` | string | "1h", "24h", "7d", "30d" |

### Response Format

All tools return JSON with this structure:

```typescript
// Success
{
  "success": true,
  "data": { ... }
}

// Error
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "tool": "tool_name",
  "timestamp": "2024-01-01T00:00:00Z"
}
```
