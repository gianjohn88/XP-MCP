# BitPay Specialist Agent

Specialized AI agent with deep knowledge of BitPay - a cryptocurrency payment processor.

## Overview

BitPay provides:

- **Invoices** - Accept crypto payments
- **Payouts** - Send crypto payments
- **Bills** - Create bills for payment
- **Rates** - Exchange rate data
- **Settlements** - Track fiat settlements

## Quick Start

### 1. Get API Token

1. Sign up at https://bitpay.com or https://test.bitpay.com
2. Go to Dashboard > Payment Tools > API Tokens
3. Create a token with required permissions

```bash
export BITPAY_API_TOKEN=your_api_token
export BITPAY_TESTNET=true  # Use test environment
```

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "bitpay": {
      "command": "npx",
      "args": ["tsx", "agents/bitpay/mcp-server/src/index.ts"],
      "env": {
        "BITPAY_API_TOKEN": "your_api_token",
        "BITPAY_TESTNET": "true"
      }
    }
  }
}
```

## Available Tools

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

### Rates
| Tool | Description |
|------|-------------|
| `bitpay_get_rates` | Get exchange rates |
| `bitpay_get_rate` | Get specific rate |

### Other
| Tool | Description |
|------|-------------|
| `bitpay_get_ledger` | Get ledger entries |
| `bitpay_get_settlements` | List settlements |
| `bitpay_get_currencies` | Get supported currencies |

## Example Usage

### Create Invoice
```
User: Create a $100 invoice for order #123

AI: [Uses bitpay_create_invoice]
    Invoice created!
    ID: ABC123
    URL: https://bitpay.com/invoice?id=ABC123
    Status: new
```

### Check Invoice Status
```
User: What's the status of invoice ABC123?

AI: [Uses bitpay_get_invoice]
    Invoice ABC123:
    Status: paid
    Amount: $100.00
    Paid: 0.0015 BTC
```

### Get Exchange Rates
```
User: What's the current BTC to USD rate?

AI: [Uses bitpay_get_rate]
    1 BTC = $67,234.50 USD
```

## Invoice Statuses

| Status | Description |
|--------|-------------|
| `new` | Awaiting payment |
| `paid` | Payment received, awaiting confirmations |
| `confirmed` | Payment confirmed |
| `complete` | Payment complete |
| `expired` | Invoice expired |
| `invalid` | Payment invalid |

## Supported Cryptocurrencies

- BTC (Bitcoin)
- BCH (Bitcoin Cash)
- ETH (Ethereum)
- LTC (Litecoin)
- DOGE (Dogecoin)
- XRP (Ripple)
- USDC, GUSD, PAX, BUSD (Stablecoins)
- And more...

## Resources

- [API Documentation](https://developer.bitpay.com/docs/getting-started)
- [API Reference](https://developer.bitpay.com/reference)
- [Test Environment](https://test.bitpay.com)
- [Dashboard](https://bitpay.com/dashboard)
