# CoinGecko Specialist Agent

Specialized AI agent with deep knowledge of CoinGecko - a comprehensive cryptocurrency data platform.

## Overview

CoinGecko provides:

- **Cryptocurrency Data** - Prices, market cap, volume
- **Exchange Data** - Exchange listings and volumes
- **Historical Data** - Price and market cap history
- **Trending** - Trending coins and searches
- **Free Tier** - Generous free API access

## Quick Start

### 1. Get API Key (Optional)

CoinGecko works without an API key (public API), but with lower rate limits.

For higher limits:
1. Sign up at https://www.coingecko.com/en/api/pricing
2. Get your API key

```bash
export COINGECKO_API_KEY=your_api_key  # Optional
export COINGECKO_PRO=false  # Set to true for Pro API
```

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "coingecko": {
      "command": "npx",
      "args": ["tsx", "agents/coingecko/mcp-server/src/index.ts"],
      "env": {
        "COINGECKO_API_KEY": "your_api_key"
      }
    }
  }
}
```

## Available Tools

### Simple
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

### Categories
| Tool | Description |
|------|-------------|
| `coingecko_get_categories_list` | Get categories list |
| `coingecko_get_categories` | Get categories with data |

### Exchanges
| Tool | Description |
|------|-------------|
| `coingecko_get_exchanges` | Get exchanges list |
| `coingecko_get_exchange` | Get exchange details |
| `coingecko_get_exchange_tickers` | Get exchange tickers |

### Global
| Tool | Description |
|------|-------------|
| `coingecko_get_trending` | Get trending coins |
| `coingecko_get_global` | Get global market data |
| `coingecko_get_global_defi` | Get global DeFi data |

## Example Usage

### Get Prices
```
User: What's the price of Bitcoin and Ethereum?

AI: [Uses coingecko_get_price]
    Bitcoin: $67,234.50
    Ethereum: $3,456.78
```

### Get Top Coins
```
User: Show me the top 10 cryptocurrencies

AI: [Uses coingecko_get_coins_markets]
    1. Bitcoin (BTC): $67,234 - Market Cap: $1.3T
    2. Ethereum (ETH): $3,456 - Market Cap: $415B
    3. Tether (USDT): $1.00 - Market Cap: $95B
    ...
```

### Get Trending
```
User: What's trending in crypto?

AI: [Uses coingecko_get_trending]
    Trending Coins:
    1. Pepe (PEPE)
    2. Bonk (BONK)
    3. Dogwifhat (WIF)
    ...
```

## Rate Limits

| Plan | Rate Limit |
|------|------------|
| Public (Free) | 10-30/min |
| Demo | 30/min |
| Analyst | 500/min |
| Pro | 1000/min |

## Resources

- [API Documentation](https://docs.coingecko.com/)
- [API Status](https://status.coingecko.com/)
- [Pricing](https://www.coingecko.com/en/api/pricing)
