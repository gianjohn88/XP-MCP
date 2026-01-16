# Moonshot/Moonit API Errors

Common errors and their solutions.

## Token Errors

### Token Not Found
```json
{
  "error": "Token not found"
}
```

**Cause:** Invalid mint address or token doesn't exist.

**Solution:**
1. Verify mint address is correct
2. Check if token was created on correct network (mainnet/devnet)
3. Token may have been burned or graduated

### Token Graduated
```json
{
  "error": "Token has graduated"
}
```

**Cause:** Trying to trade on bonding curve after graduation.

**Solution:**
1. Check token's `graduated` status first
2. Use DEX (Raydium/Meteora) for graduated tokens
3. Bonding curve is no longer active

## Trading Errors

### Insufficient Balance
```json
{
  "error": "Insufficient balance"
}
```

**Cause:** Not enough SOL or tokens for trade.

**Solution:**
1. Check wallet balance
2. Account for transaction fees (~0.001 SOL)
3. Verify token balance for sells

### Slippage Exceeded
```json
{
  "error": "Slippage exceeded"
}
```

**Cause:** Price moved beyond slippage tolerance.

**Solution:**
1. Increase slippageBps
2. Get fresh quote
3. Trade smaller amounts

```typescript
// Higher slippage for volatile tokens
const tx = await moonshot_buy({
  tokenMint: mint,
  amount: '1000000000',
  fixedSide: 'in',
  slippageBps: 1000  // 10% slippage
});
```

### Price Impact Too High
```json
{
  "error": "Price impact too high"
}
```

**Cause:** Trade size too large relative to liquidity.

**Solution:**
1. Trade smaller amounts
2. Split into multiple trades
3. Check curve position first

## Minting Errors

### Rate Limited
```json
{
  "error": "Rate limit exceeded"
}
```

**Cause:** Too many mint requests.

**Solution:**
1. Wait 10 seconds between mint requests
2. Limit: 2 requests per 10 seconds per IP

### Invalid Parameters
```json
{
  "error": "Invalid mint parameters"
}
```

**Cause:** Missing or invalid mint parameters.

**Solution:**
1. Verify all required fields (name, symbol, curveType)
2. Check symbol length (usually 2-10 chars)
3. Verify image URI is valid

### Symbol Already Exists
```json
{
  "error": "Symbol already exists"
}
```

**Cause:** Token with same symbol already exists.

**Solution:**
1. Choose a different symbol
2. Add numbers or variations

## Transaction Errors

### Transaction Failed
```json
{
  "error": "Transaction failed"
}
```

**Cause:** On-chain transaction failed.

**Common Reasons:**
- Insufficient SOL for fees
- Account constraints
- Network congestion

**Solution:**
1. Check wallet SOL balance
2. Retry with higher priority fee
3. Wait and retry

### Signature Verification Failed
```json
{
  "error": "Signature verification failed"
}
```

**Cause:** Invalid transaction signature.

**Solution:**
1. Ensure correct wallet is signing
2. Don't modify transaction after signing
3. Check transaction hasn't expired

## Common Mistakes

### 1. Trading Graduated Tokens
```typescript
// ❌ Wrong - not checking graduation status
const tx = await moonshot_buy({ tokenMint: mint, ... });

// ✅ Correct - check first
const token = await moonshot_get_token({ mint });
if (token.graduated) {
  console.log('Use DEX instead - token has graduated');
} else {
  const tx = await moonshot_buy({ tokenMint: mint, ... });
}
```

### 2. Wrong Amount Format
```typescript
// ❌ Wrong - using decimal
const tx = await moonshot_buy({
  amount: '1.5',  // Wrong!
  ...
});

// ✅ Correct - use smallest unit
const tx = await moonshot_buy({
  amount: '1500000000',  // 1.5 SOL in lamports
  ...
});
```

### 3. Ignoring Price Impact
```typescript
// ❌ Wrong - not checking price impact
const tx = await moonshot_buy({ ... });

// ✅ Correct - check quote first
const quote = await moonshot_get_quote({ ... });
if (quote.priceImpact > 5) {
  console.warn(`High price impact: ${quote.priceImpact}%`);
}
```

### 4. Low Slippage for Volatile Tokens
```typescript
// ❌ Wrong - low slippage
const tx = await moonshot_buy({
  slippageBps: 50,  // 0.5% - too low!
  ...
});

// ✅ Correct - appropriate slippage
const tx = await moonshot_buy({
  slippageBps: 500,  // 5% for volatile tokens
  ...
});
```

### 5. Using Deprecated SDK
```typescript
// ❌ Wrong - deprecated package
import { Moonshot } from 'moonshot-sdk';

// ✅ Correct - use new package
import { Moonit } from '@moonit/sdk';
```

## Getting Help

1. Check [Moonit Docs](https://docs.moon.it)
2. Check [SDK GitHub](https://github.com/gomoonit/moonit-sdk)
3. Join Discord community
