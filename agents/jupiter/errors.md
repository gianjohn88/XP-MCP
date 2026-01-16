# Jupiter Swap API Errors

Common errors and their solutions.

## Authentication Errors

### 401 - Unauthorized
```json
{
  "error": "Unauthorized"
}
```

**Cause:** Missing or invalid API key for paid tier.

**Solution:**
1. Get API key from https://portal.jup.ag
2. Add header: `x-api-key: YOUR_KEY`
3. Or use free tier: `lite-api.jup.ag`

## Rate Limit Errors

### 429 - Too Many Requests
```json
{
  "error": "Rate limit exceeded"
}
```

**Rate Limits:**
| Tier | Quote | Swap |
|------|-------|------|
| Free | 60/min | 30/min |
| Starter | 600/min | 300/min |
| Growth | 3000/min | 1500/min |
| Pro | 6000/min | 3000/min |

**Solution:**
1. Implement exponential backoff
2. Upgrade to paid tier
3. Cache quotes when possible

```typescript
async function withRetry(fn, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (error.status === 429 && i < maxRetries - 1) {
        await new Promise(r => setTimeout(r, Math.pow(2, i) * 1000));
        continue;
      }
      throw error;
    }
  }
}
```

## Quote Errors

### No Route Found
```json
{
  "error": "No route found"
}
```

**Cause:** No trading path exists between tokens.

**Solution:**
1. Verify both token addresses are correct
2. Check if tokens are tradable
3. Try with different intermediate tokens
4. Remove `onlyDirectRoutes` restriction

### Invalid Amount
```json
{
  "error": "Invalid amount"
}
```

**Cause:** Amount is zero, negative, or too large.

**Solution:**
1. Amount must be positive integer string
2. Amount is in smallest unit (lamports/base units)
3. Check token decimals

```typescript
// Convert 1 SOL to lamports
const amount = (1 * 10 ** 9).toString(); // "1000000000"

// Convert 100 USDC to base units
const amount = (100 * 10 ** 6).toString(); // "100000000"
```

### Slippage Too High
```json
{
  "error": "Slippage exceeds maximum"
}
```

**Cause:** Slippage basis points too high.

**Solution:**
- Max slippage is typically 5000 bps (50%)
- Use reasonable slippage: 50-500 bps (0.5%-5%)

### Quote Expired
```json
{
  "error": "Quote expired"
}
```

**Cause:** Quote is older than ~30 seconds.

**Solution:**
1. Get fresh quote before swap
2. Don't cache quotes for long
3. Implement quote refresh logic

## Swap Errors

### Simulation Failed
```json
{
  "simulationError": "Transaction simulation failed: ..."
}
```

**Cause:** Transaction would fail on-chain.

**Common Reasons:**
- Insufficient balance
- Token account doesn't exist
- Price moved beyond slippage
- Account constraints violated

**Solution:**
1. Check wallet balance
2. Increase slippage
3. Get fresh quote
4. Verify token accounts exist

### Insufficient Balance
```json
{
  "error": "Insufficient balance"
}
```

**Cause:** Wallet doesn't have enough tokens.

**Solution:**
1. Check wallet balance before swap
2. Account for transaction fees (~0.001 SOL)
3. Leave buffer for rent

### Transaction Too Large
```json
{
  "error": "Transaction too large"
}
```

**Cause:** Transaction exceeds size limit.

**Solution:**
1. Reduce `maxAccounts` parameter
2. Use `asLegacyTransaction: true`
3. Use simpler routes (fewer hops)

## Token Errors

### Token Not Found
```json
{
  "error": "Token not found"
}
```

**Cause:** Invalid mint address.

**Solution:**
1. Verify mint address is correct
2. Check if token is on Jupiter's list
3. Use `jupiter_search_tokens` to find correct address

### Token Not Tradable
```json
{
  "error": "Token not tradable"
}
```

**Cause:** Token has no liquidity pools.

**Solution:**
1. Check if token has liquidity
2. Use `jupiter_get_tradable_mints` to verify
3. Token may be too new or delisted

## Deprecated Endpoint Errors

### 404 - Not Found
```json
{
  "error": "Not found"
}
```

**Cause:** Using deprecated endpoint.

**Deprecated Endpoints (as of Oct 2025):**
- ❌ `quote-api.jup.ag/v6`
- ❌ `tokens.jup.ag`
- ❌ `price.jup.ag/v2`

**Current Endpoints:**
- ✅ `lite-api.jup.ag/swap/v1/quote`
- ✅ `api.jup.ag/swap/v1/quote`
- ✅ `api.jup.ag/tokens/v1`
- ✅ `api.jup.ag/price/v2`

## Common Mistakes

### 1. Wrong Amount Format
```typescript
// ❌ Wrong - using decimal
const quote = await jupiter_get_quote({
  amount: '1.5',  // Wrong!
  ...
});

// ✅ Correct - use smallest unit
const quote = await jupiter_get_quote({
  amount: '1500000000',  // 1.5 SOL in lamports
  ...
});
```

### 2. Ignoring Price Impact
```typescript
// ❌ Wrong - not checking price impact
const quote = await jupiter_get_quote({ ... });
await jupiter_get_swap_transaction({ quoteResponse: quote, ... });

// ✅ Correct - check price impact first
const quote = await jupiter_get_quote({ ... });
if (parseFloat(quote.priceImpactPct) > 1) {
  console.warn(`High price impact: ${quote.priceImpactPct}%`);
}
await jupiter_get_swap_transaction({ quoteResponse: quote, ... });
```

### 3. Stale Quotes
```typescript
// ❌ Wrong - using old quote
const quote = await jupiter_get_quote({ ... });
// ... 5 minutes later ...
await jupiter_get_swap_transaction({ quoteResponse: quote, ... }); // May fail!

// ✅ Correct - get fresh quote
const quote = await jupiter_get_quote({ ... });
// Execute immediately
await jupiter_get_swap_transaction({ quoteResponse: quote, ... });
```

### 4. Wrong Slippage for Volatile Tokens
```typescript
// ❌ Wrong - low slippage for meme coin
const quote = await jupiter_get_quote({
  inputMint: SOL,
  outputMint: MEME_COIN,
  slippageBps: 50,  // 0.5% - too low!
  ...
});

// ✅ Correct - higher slippage for volatile tokens
const quote = await jupiter_get_quote({
  inputMint: SOL,
  outputMint: MEME_COIN,
  slippageBps: 500,  // 5% for meme coins
  ...
});
```

### 5. Not Handling SOL Wrapping
```typescript
// ❌ Wrong - forgetting to wrap SOL
const quote = await jupiter_get_quote({
  inputMint: 'native',  // Wrong!
  ...
});

// ✅ Correct - use wrapped SOL address
const quote = await jupiter_get_quote({
  inputMint: 'So11111111111111111111111111111111111111112',
  ...
});
// And set wrapAndUnwrapSol: true in swap
```

## Getting Help

1. Check [API Docs](https://hub.jup.ag/docs)
2. Check [Status Page](https://status.jup.ag)
3. Join [Discord](https://discord.gg/jup)
4. Developer Portal: https://portal.jup.ag
