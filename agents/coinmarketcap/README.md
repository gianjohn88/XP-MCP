# CoinMarketCap Specialist Agent

Specialized AI agent with deep knowledge of CoinMarketCap - the world's most-referenced cryptocurrency data platform.

## Overview

CoinMarketCap provides:

- **Cryptocurrency Data** - Prices, market cap, volume
- **Exchange Data** - Exchange listings and volumes
- **Global Metrics** - Total market cap, BTC dominance
- **Historical Data** - OHLCV, price history
- **Metadata** - Logos, descriptions, links

## Quick Start

### 1. Get API Key

1. Sign up at https://coinmarketcap.com/api/
2. Get your API key from the dashboard
3. Choose a plan (Basic is free)

```bash
export CMC_API_KEY=your_api_key
export CMC_SANDBOX=false  # Set to true for sandbox
```

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "coinmarketcap": {
      "command": "npx",
      "args": ["tsx", "agents/coinmarketcap/mcp-server/src/index.ts"],
      "env": {
        "CMC_API_KEY": "your_api_key"
      }
    }
  }
}
```

## Available Tools

### Cryptocurrency
| Tool | Description |
|------|-------------|
| `cmc_get_map` | Get ID map for all coins |
| `cmc_get_metadata` | Get metadata (logo, links) |
| `cmc_get_listings` | Get latest listings |
| `cmc_get_quotes` | Get quotes for specific coins |
| `cmc_get_market_pairs` | Get market pairs |
| `cmc_get_ohlcv_latest` | Get latest OHLCV |
| `cmc_get_ohlcv_historical` | Get historical OHLCV |
| `cmc_get_categories` | Get categories |
| `cmc_get_category` | Get coins in category |
| `cmc_get_trending` | Get trending coins |

### Exchange
| Tool | Description |
|------|-------------|
| `cmc_get_exchange_map` | Get exchange ID map |
| `cmc_get_exchange_metadata` | Get exchange metadata |
| `cmc_get_exchange_listings` | Get exchange listings |

### Global
| Tool | Description |
|------|-------------|
| `cmc_get_global_metrics` | Get global market metrics |

### Tools
| Tool | Description |
|------|-------------|
| `cmc_price_conversion` | Convert between currencies |
| `cmc_get_fiat_map` | Get fiat currency map |
| `cmc_get_key_info` | Get API key usage |

## Example Usage

### Get Top Cryptocurrencies
```
User: What are the top 10 cryptocurrencies?

AI: [Uses cmc_get_listings]
    1. Bitcoin (BTC): $67,234 (+2.5%)
    2. Ethereum (ETH): $3,456 (+1.8%)
    3. Tether (USDT): $1.00 (0.0%)
    ...
```

### Get Global Market Data
```
User: What's the total crypto market cap?

AI: [Uses cmc_get_global_metrics]
    Total Market Cap: $2.5 trillion
    BTC Dominance: 52.3%
    ETH Dominance: 17.8%
    Active Cryptocurrencies: 10,234
```

### Price Conversion
```
User: How much is 1 BTC in EUR?

AI: [Uses cmc_price_conversion]
    1 BTC = €62,345.67
```

## API Plans

| Plan | Monthly Credits | Rate Limit |
|------|-----------------|------------|
| Basic (Free) | 10,000 | 30/min |
| Hobbyist | 40,000 | 30/min |
| Startup | 120,000 | 60/min |
| Standard | 500,000 | 90/min |
| Professional | 2,000,000 | 90/min |

## Resources

- [API Documentation](https://coinmarketcap.com/api/documentation/v1/)
- [Dashboard](https://pro.coinmarketcap.com/account)
- [Sandbox](https://sandbox-api.coinmarketcap.com)
