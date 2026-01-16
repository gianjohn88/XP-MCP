# Raydium API Errors

Common errors and their solutions.

## Quote Errors

### No Route Found
```json
{
  "success": false,
  "msg": "No route found"
}
```

**Cause:** No trading path exists between tokens.

**Solution:**
1. Verify both token addresses are correct
2. Check if tokens have liquidity pools
3. Try with different intermediate tokens
4. Check if pool exists: `raydium_get_pool_by_mints`

### Invalid Amount
```json
{
  "success": false,
  "msg": "Invalid amount"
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

### Quote Expired
```json
{
  "success": false,
  "msg": "Quote expired"
}
```

**Cause:** Quote is older than validity period.

**Solution:**
1. Get fresh quote before building transaction
2. Execute immediately after getting quote
3. Don't cache quotes

## Transaction Errors

### Simulation Failed
```json
{
  "success": false,
  "msg": "Transaction simulation failed"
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
  "success": false,
  "msg": "Insufficient balance"
}
```

**Cause:** Wallet doesn't have enough tokens.

**Solution:**
1. Check wallet balance before swap
2. Account for transaction fees (~0.001 SOL)
3. Leave buffer for rent

### Invalid Transaction Version
```json
{
  "success": false,
  "msg": "Invalid txVersion"
}
```

**Cause:** Invalid transaction version specified.

**Solution:**
1. Use `V0` (recommended) or `LEGACY`
2. V0 is more efficient with lookup tables
3. Use LEGACY only for old wallet compatibility

## Pool Errors

### Pool Not Found
```json
{
  "success": false,
  "msg": "Pool not found"
}
```

**Cause:** Invalid pool ID or pool doesn't exist.

**Solution:**
1. Verify pool ID is correct
2. Use `raydium_get_pool_by_mints` to find pools
3. Check if pool is active

### Invalid Pool Type
```json
{
  "success": false,
  "msg": "Invalid poolType"
}
```

**Cause:** Invalid pool type filter.

**Solution:**
Valid pool types:
- `all` - All pools
- `standard` - AMM v4 pools
- `concentrated` - CLMM pools
- `cpmm` - CPMM pools

## Rate Limit Errors

### 429 - Too Many Requests
```json
{
  "success": false,
  "msg": "Rate limit exceeded"
}
```

**Solution:**
1. Implement exponential backoff
2. Cache responses when possible
3. Reduce request frequency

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

## Common Mistakes

### 1. Wrong Amount Format
```typescript
// ❌ Wrong - using decimal
const quote = await raydium_swap_quote_in({
  amount: '1.5',  // Wrong!
  ...
});

// ✅ Correct - use smallest unit
const quote = await raydium_swap_quote_in({
  amount: '1500000000',  // 1.5 SOL in lamports
  ...
});
```

### 2. Not Checking Price Impact
```typescript
// ❌ Wrong - not checking price impact
const quote = await raydium_swap_quote_in({ ... });
await raydium_swap_transaction({ swapResponse: quote, ... });

// ✅ Correct - check price impact first
const quote = await raydium_swap_quote_in({ ... });
if (quote.data.priceImpactPct > 1) {
  console.warn(`High price impact: ${quote.data.priceImpactPct}%`);
}
await raydium_swap_transaction({ swapResponse: quote, ... });
```

### 3. Using LEGACY When V0 Works
```typescript
// ❌ Suboptimal - using LEGACY unnecessarily
const quote = await raydium_swap_quote_in({
  txVersion: 'LEGACY',  // Less efficient
  ...
});

// ✅ Better - use V0 for efficiency
const quote = await raydium_swap_quote_in({
  txVersion: 'V0',  // More efficient with lookup tables
  ...
});
```

### 4. Not Using Priority Fees
```typescript
// ❌ Wrong - no priority fee
const tx = await raydium_swap_transaction({
  computeUnitPriceMicroLamports: '0',  // May not confirm
  ...
});

// ✅ Correct - use recommended priority fee
const fee = await raydium_get_priority_fee();
const tx = await raydium_swap_transaction({
  computeUnitPriceMicroLamports: fee.data.default.h,  // High priority
  ...
});
```

### 5. Forgetting SOL Wrapping
```typescript
// ❌ Wrong - not handling SOL wrapping
const tx = await raydium_swap_transaction({
  wrapSol: false,  // Will fail if swapping native SOL
  ...
});

// ✅ Correct - enable SOL wrapping
const tx = await raydium_swap_transaction({
  wrapSol: true,
  unwrapSol: true,
  ...
});
```

### 6. Wrong Slippage for Volatile Tokens
```typescript
// ❌ Wrong - low slippage for meme coin
const quote = await raydium_swap_quote_in({
  inputMint: SOL,
  outputMint: MEME_COIN,
  slippageBps: 50,  // 0.5% - too low!
  ...
});

// ✅ Correct - higher slippage for volatile tokens
const quote = await raydium_swap_quote_in({
  inputMint: SOL,
  outputMint: MEME_COIN,
  slippageBps: 500,  // 5% for meme coins
  ...
});
```

## Getting Help

1. Check [API Docs](https://docs.raydium.io/raydium/for-developers/api)
2. Check [SDK Examples](https://github.com/raydium-io/raydium-sdk-V2)
3. Join [Discord](https://discord.gg/raydium)
