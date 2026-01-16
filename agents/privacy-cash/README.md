# Privacy Cash Specialist Agent

Specialized AI agent with deep knowledge of Privacy Cash - a privacy layer for Solana.

## Overview

Privacy Cash enables private transactions on Solana:

- **Private SOL** - Deposit and withdraw SOL privately
- **Private SPL Tokens** - Support for USDC, USDT
- **Relayer Network** - Transactions routed for privacy
- **Audited** - Security audit by Zigtur

## Quick Start

### 1. Set Environment Variables

```bash
export SOLANA_PRIVATE_KEY=your_base58_private_key
export SOLANA_RPC_URL=https://api.mainnet-beta.solana.com  # Optional
export SOLANA_NETWORK=mainnet-beta  # or devnet
```

### 2. Add to Cursor MCP Config

```json
{
  "mcpServers": {
    "privacy-cash": {
      "command": "npx",
      "args": ["tsx", "agents/privacy-cash/mcp-server/src/index.ts"],
      "env": {
        "SOLANA_PRIVATE_KEY": "your_private_key"
      }
    }
  }
}
```

## Available Tools

### SOL Operations
| Tool | Description |
|------|-------------|
| `privacy_cash_deposit_sol` | Deposit SOL into privacy layer |
| `privacy_cash_withdraw_sol` | Withdraw SOL privately |
| `privacy_cash_get_private_balance_sol` | Check private SOL balance |

### SPL Token Operations
| Tool | Description |
|------|-------------|
| `privacy_cash_deposit_spl` | Deposit USDC/USDT |
| `privacy_cash_withdraw_spl` | Withdraw USDC/USDT |
| `privacy_cash_get_private_balance_spl` | Check private token balance |

### Utility
| Tool | Description |
|------|-------------|
| `privacy_cash_get_supported_tokens` | List supported tokens |
| `privacy_cash_get_relayer_status` | Check relayer status |
| `privacy_cash_estimate_fees` | Estimate transaction fees |

## Example Usage

### Private SOL Transfer
```
User: I want to send 5 SOL privately to wallet ABC123...

AI: [Uses privacy_cash_deposit_sol]
    Deposited 5 SOL to privacy layer
    Commitment: 0x123...
    
    [Waits for privacy]
    
    [Uses privacy_cash_withdraw_sol]
    Withdrew 5 SOL to ABC123...
    Transaction: 5K7x...
```

### Check Private Balance
```
User: What's my private balance?

AI: [Uses privacy_cash_get_private_balance_sol]
    Private SOL: 2.5 SOL
    
    [Uses privacy_cash_get_private_balance_spl for USDC]
    Private USDC: 150 USDC
```

## Privacy Best Practices

⚠️ **Important for maintaining privacy:**

1. **Use different addresses** - Never withdraw to deposit address
2. **Wait between transactions** - At least 1 hour between deposit/withdraw
3. **Vary amounts** - Don't withdraw exact deposit amount
4. **Avoid patterns** - Randomize timing and amounts
5. **Use fresh wallets** - Create new wallets for withdrawals

## Supported Tokens

| Token | Mint Address | Decimals |
|-------|--------------|----------|
| SOL | Native | 9 |
| USDC | `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v` | 6 |
| USDT | `Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB` | 6 |

## Resources

- [Privacy Cash SDK](https://github.com/Privacy-Cash/privacy-cash-sdk)
- [Security Audit](https://github.com/Privacy-Cash/privacy-cash-sdk) (Zigtur)

## Requirements

- Node.js 24+
- Solana wallet with private key
- SOL for transaction fees
