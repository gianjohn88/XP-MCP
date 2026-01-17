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

---

## Helius Agent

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
| `helius_get_asset_proof_batch` | Batch get proofs |
| `helius_get_signatures_for_asset` | Get signatures for asset |
| `helius_get_token_accounts` | Get token accounts |
| `helius_get_nft_editions` | Get NFT editions |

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
| `helius_get_all_webhooks` | List all webhooks |
| `helius_get_webhook` | Get webhook by ID |
| `helius_create_webhook` | Create webhook |
| `helius_edit_webhook` | Update webhook |
| `helius_delete_webhook` | Delete webhook |
| `helius_append_addresses_to_webhook` | Add addresses |
| `helius_remove_addresses_from_webhook` | Remove addresses |

### Utility

| Tool | Description |
|------|-------------|
| `helius_get_names` | Get domain names for address |
| `helius_get_balances` | Get SOL and token balances |
| `helius_health_check` | Check API health |

---

## Privacy Cash Agent

Privacy layer for Solana - private SOL and SPL token transactions.

### SOL Operations

| Tool | Description |
|------|-------------|
| `privacy_cash_deposit_sol` | Deposit SOL to privacy layer |
| `privacy_cash_withdraw_sol` | Withdraw SOL privately |
| `privacy_cash_get_private_balance_sol` | Get private SOL balance |

### SPL Token Operations

| Tool | Description |
|------|-------------|
| `privacy_cash_deposit_spl` | Deposit USDC/USDT |
| `privacy_cash_withdraw_spl` | Withdraw USDC/USDT |
| `privacy_cash_get_private_balance_spl` | Get private token balance |

### Utility

| Tool | Description |
|------|-------------|
| `privacy_cash_get_supported_tokens` | List supported tokens |
| `privacy_cash_get_relayer_status` | Check relayer status |
| `privacy_cash_estimate_fees` | Estimate fees |
| `privacy_cash_health_check` | Check service health |

---

## Jupiter Agent

Solana's leading DEX aggregator - best swap rates across all DEXes.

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
| `jupiter_search_tokens` | Search tokens |
| `jupiter_get_token` | Get token info |
| `jupiter_get_tradable_mints` | Get tradable tokens |

### Utility

| Tool | Description |
|------|-------------|
| `jupiter_get_indexed_route_map` | Get available routes |
| `jupiter_health_check` | Check API health |

---

## DFlow Agent

Solana DEX aggregator with imperative and declarative (intent-based) swaps.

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

---

## Raydium Agent

Solana's leading AMM and liquidity protocol.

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

---

## Moonshot Agent

Solana bonding curve token launchpad (formerly Moonit).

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

---

## Meteora Agent

Dynamic Liquidity Market Maker (DLMM) on Solana.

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

---

## Vanish Agent

Privacy/stealth trading on Solana.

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

---

## Sol Incinerator Agent

Solana wallet cleanup tool - burn tokens, close accounts, reclaim SOL.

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

---

## Binance Agent

Binance Spot Trading API.

### Market Data

| Tool | Description |
|------|-------------|
| `binance_get_exchange_info` | Get exchange info |
| `binance_get_ticker` | Get ticker price |
| `binance_get_ticker_24hr` | Get 24hr stats |
| `binance_get_orderbook` | Get order book |
| `binance_get_trades` | Get recent trades |
| `binance_get_klines` | Get candlestick data |
| `binance_get_avg_price` | Get average price |

### Trading (Authenticated)

| Tool | Description |
|------|-------------|
| `binance_create_order` | Place new order |
| `binance_cancel_order` | Cancel order |
| `binance_cancel_all_orders` | Cancel all orders |
| `binance_get_order` | Get order details |
| `binance_get_open_orders` | Get open orders |
| `binance_get_all_orders` | Get order history |

### Account (Authenticated)

| Tool | Description |
|------|-------------|
| `binance_get_account` | Get account info |
| `binance_get_my_trades` | Get trade history |

### Utility

| Tool | Description |
|------|-------------|
| `binance_get_time` | Get server time |
| `binance_health_check` | Check API health |

---

## Bybit Agent

Bybit V5 Unified API for spot and derivatives.

### Market Data

| Tool | Description |
|------|-------------|
| `bybit_get_instruments` | Get instrument specs |
| `bybit_get_orderbook` | Get order book |
| `bybit_get_tickers` | Get ticker info |
| `bybit_get_klines` | Get candlestick data |
| `bybit_get_trades` | Get recent trades |
| `bybit_get_funding_rate` | Get funding rate |

### Trading (Authenticated)

| Tool | Description |
|------|-------------|
| `bybit_create_order` | Place new order |
| `bybit_amend_order` | Modify order |
| `bybit_cancel_order` | Cancel order |
| `bybit_cancel_all_orders` | Cancel all orders |
| `bybit_get_open_orders` | Get open orders |
| `bybit_get_order_history` | Get order history |

### Position (Authenticated)

| Tool | Description |
|------|-------------|
| `bybit_get_positions` | Get positions |
| `bybit_set_leverage` | Set leverage |
| `bybit_set_trading_stop` | Set TP/SL |

### Account (Authenticated)

| Tool | Description |
|------|-------------|
| `bybit_get_wallet_balance` | Get wallet balance |
| `bybit_get_fee_rate` | Get fee rates |

### Utility

| Tool | Description |
|------|-------------|
| `bybit_get_server_time` | Get server time |
| `bybit_health_check` | Check API health |

---

## Coinbase Agent

Coinbase Exchange (Pro) API.

### Market Data

| Tool | Description |
|------|-------------|
| `coinbase_get_products` | Get all trading pairs |
| `coinbase_get_product` | Get product details |
| `coinbase_get_product_book` | Get order book |
| `coinbase_get_product_ticker` | Get ticker |
| `coinbase_get_product_trades` | Get recent trades |
| `coinbase_get_product_candles` | Get candlestick data |
| `coinbase_get_product_stats` | Get 24hr stats |

### Trading (Authenticated)

| Tool | Description |
|------|-------------|
| `coinbase_create_order` | Place new order |
| `coinbase_cancel_order` | Cancel order |
| `coinbase_cancel_all_orders` | Cancel all orders |
| `coinbase_get_orders` | Get orders |
| `coinbase_get_order` | Get order details |
| `coinbase_get_fills` | Get fills/trades |

### Account (Authenticated)

| Tool | Description |
|------|-------------|
| `coinbase_get_accounts` | Get all accounts |
| `coinbase_get_account` | Get account details |
| `coinbase_get_account_history` | Get account history |
| `coinbase_get_account_holds` | Get account holds |

### Utility

| Tool | Description |
|------|-------------|
| `coinbase_get_time` | Get server time |
| `coinbase_health_check` | Check API health |

---

## OKX Agent

OKX V5 Unified API for spot and derivatives.

### Market Data

| Tool | Description |
|------|-------------|
| `okx_get_instruments` | Get instrument specs |
| `okx_get_orderbook` | Get order book |
| `okx_get_ticker` | Get ticker |
| `okx_get_tickers` | Get all tickers |
| `okx_get_trades` | Get recent trades |
| `okx_get_candles` | Get candlestick data |
| `okx_get_funding_rate` | Get funding rate |

### Trading (Authenticated)

| Tool | Description |
|------|-------------|
| `okx_create_order` | Place new order |
| `okx_amend_order` | Modify order |
| `okx_cancel_order` | Cancel order |
| `okx_cancel_all_orders` | Cancel all orders |
| `okx_get_order` | Get order details |
| `okx_get_open_orders` | Get open orders |
| `okx_get_order_history` | Get order history |

### Account (Authenticated)

| Tool | Description |
|------|-------------|
| `okx_get_balance` | Get account balance |
| `okx_get_positions` | Get positions |
| `okx_set_leverage` | Set leverage |

### Utility

| Tool | Description |
|------|-------------|
| `okx_get_time` | Get server time |
| `okx_health_check` | Check API health |

---

## Hyperliquid Agent

Decentralized perpetual exchange on Arbitrum.

### Market Data

| Tool | Description |
|------|-------------|
| `hyperliquid_get_meta` | Get exchange metadata |
| `hyperliquid_get_all_mids` | Get all mid prices |
| `hyperliquid_get_l2_book` | Get order book |
| `hyperliquid_get_candles` | Get candlestick data |
| `hyperliquid_get_funding_history` | Get funding rate history |

### Account

| Tool | Description |
|------|-------------|
| `hyperliquid_get_user_state` | Get account state |
| `hyperliquid_get_open_orders` | Get open orders |
| `hyperliquid_get_user_fills` | Get trade history |
| `hyperliquid_get_user_funding` | Get funding payments |
| `hyperliquid_get_user_rate_limit` | Get rate limit status |

### Trading (Wallet Signature Required)

| Tool | Description |
|------|-------------|
| `hyperliquid_place_order` | Place new order |
| `hyperliquid_cancel_order` | Cancel order |
| `hyperliquid_update_leverage` | Update leverage |

### Utility

| Tool | Description |
|------|-------------|
| `hyperliquid_health_check` | Check API health |

---

## CoinMarketCap Agent

Cryptocurrency market data and analytics.

### Listings & Quotes

| Tool | Description |
|------|-------------|
| `coinmarketcap_get_listings` | Get latest listings |
| `coinmarketcap_get_quotes` | Get price quotes |
| `coinmarketcap_get_quotes_historical` | Get historical quotes |
| `coinmarketcap_get_info` | Get crypto metadata |
| `coinmarketcap_get_map` | Get ID map |

### Market Data

| Tool | Description |
|------|-------------|
| `coinmarketcap_get_global_metrics` | Get global market metrics |
| `coinmarketcap_get_trending` | Get trending cryptos |
| `coinmarketcap_get_gainers_losers` | Get top movers |
| `coinmarketcap_get_categories` | Get categories |
| `coinmarketcap_get_category` | Get category details |

### Exchange Data

| Tool | Description |
|------|-------------|
| `coinmarketcap_get_exchange_listings` | Get exchange listings |
| `coinmarketcap_get_exchange_quotes` | Get exchange quotes |
| `coinmarketcap_get_exchange_info` | Get exchange info |

### Utility

| Tool | Description |
|------|-------------|
| `coinmarketcap_health_check` | Check API health |

---

## CoinGecko Agent

Comprehensive cryptocurrency data platform.

### Simple Prices

| Tool | Description |
|------|-------------|
| `coingecko_get_price` | Get simple price |
| `coingecko_get_token_price` | Get token price by contract |
| `coingecko_get_supported_vs_currencies` | Get supported currencies |

### Coins

| Tool | Description |
|------|-------------|
| `coingecko_get_coins_list` | Get all coins list |
| `coingecko_get_coins_markets` | Get coins with market data |
| `coingecko_get_coin` | Get coin details |
| `coingecko_get_coin_tickers` | Get coin tickers |
| `coingecko_get_coin_history` | Get historical data |
| `coingecko_get_coin_market_chart` | Get market chart |
| `coingecko_get_coin_ohlc` | Get OHLC data |

### Categories & Exchanges

| Tool | Description |
|------|-------------|
| `coingecko_get_categories_list` | Get categories list |
| `coingecko_get_categories` | Get categories with data |
| `coingecko_get_exchanges` | Get exchanges list |
| `coingecko_get_exchange` | Get exchange details |
| `coingecko_get_exchange_tickers` | Get exchange tickers |

### Global & Trending

| Tool | Description |
|------|-------------|
| `coingecko_get_trending` | Get trending coins |
| `coingecko_get_global` | Get global market data |
| `coingecko_get_global_defi` | Get global DeFi data |

### Utility

| Tool | Description |
|------|-------------|
| `coingecko_ping` | Check API status |
| `coingecko_health_check` | Check API health |

---

## BitPay Agent

Cryptocurrency payment processing.

### Invoices

| Tool | Description |
|------|-------------|
| `bitpay_create_invoice` | Create payment invoice |
| `bitpay_get_invoice` | Get invoice details |
| `bitpay_get_invoices` | List invoices |

### Payouts

| Tool | Description |
|------|-------------|
| `bitpay_create_payout` | Create payout |
| `bitpay_get_payout` | Get payout details |
| `bitpay_get_payouts` | List payouts |
| `bitpay_cancel_payout` | Cancel payout |

### Bills

| Tool | Description |
|------|-------------|
| `bitpay_create_bill` | Create bill |
| `bitpay_get_bill` | Get bill details |
| `bitpay_get_bills` | List bills |

### Rates & Ledger

| Tool | Description |
|------|-------------|
| `bitpay_get_rates` | Get exchange rates |
| `bitpay_get_rate` | Get specific rate |
| `bitpay_get_ledger` | Get ledger entries |
| `bitpay_get_settlements` | Get settlements |
| `bitpay_get_settlement` | Get settlement details |

### Utility

| Tool | Description |
|------|-------------|
| `bitpay_get_currencies` | Get supported currencies |
| `bitpay_health_check` | Check API health |

---

## Kalshi Agent

Regulated event contract exchange.

### Markets

| Tool | Description |
|------|-------------|
| `kalshi_get_markets` | List markets |
| `kalshi_get_market` | Get market details |
| `kalshi_get_market_orderbook` | Get orderbook |
| `kalshi_get_market_history` | Get price history |

### Events & Series

| Tool | Description |
|------|-------------|
| `kalshi_get_events` | List events |
| `kalshi_get_event` | Get event details |
| `kalshi_get_series` | List series |

### Trading (Authenticated)

| Tool | Description |
|------|-------------|
| `kalshi_create_order` | Place order |
| `kalshi_get_order` | Get order details |
| `kalshi_get_orders` | List orders |
| `kalshi_cancel_order` | Cancel order |
| `kalshi_batch_create_orders` | Place multiple orders |
| `kalshi_batch_cancel_orders` | Cancel multiple orders |

### Account (Authenticated)

| Tool | Description |
|------|-------------|
| `kalshi_get_positions` | Get all positions |
| `kalshi_get_balance` | Get account balance |
| `kalshi_get_fills` | Get trade fills |
| `kalshi_get_settlements` | Get settlements |

### Utility

| Tool | Description |
|------|-------------|
| `kalshi_health_check` | Check API health |
