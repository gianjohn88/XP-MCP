# DFlow Swap API Errors

Common errors and their solutions.

## Authentication Errors

### 401 - Unauthorized
```json
{
  "error": "Unauthorized"
}
```

**Cause:** Missing or invalid API key.

**Solution:**
1. Get API key from https://dflow.net
2. Add header: `x-api-key: YOUR_KEY`
3. Set environment variable: `DFLOW_API_KEY=your_key`

```typescript
const headers = {
  'x-api-key': process.env.DFLOW_API_KEY,
  'Content-Type': 'application/json'
};
```

### 403 - Forbidden
```json
{
  "error": "API key does not have access to this endpoint"
}
```

**Cause:** API key lacks permissions for the endpoint.

**Solution:**
1. Check your API key tier
2. Contact DFlow support for access upgrade

## Rate Limit Errors

### 429 - Too Many Requests
```json
{
  "error": "Rate limit exceeded"
}
```

**Solution:**
1. Implement exponential backoff
2. Cache quotes when possible
3. Contact DFlow for higher limits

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
2. Check if tokens are supported: `dflow_get_tokens`
3. Try removing `onlyDirectRoutes` restriction
4. Check if there's sufficient liquidity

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
3. Execute immediately after getting quote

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
2. Use simpler routes (fewer hops)
3. Split into multiple swaps

## Order API Errors

### Order Not Found
```json
{
  "error": "Order not found"
}
```

**Cause:** Invalid order ID or order expired.

**Solution:**
1. Verify order ID is correct
2. Orders expire after a certain time
3. Create a new order

### Order Already Filled
```json
{
  "error": "Order already filled"
}
```

**Cause:** Trying to cancel or modify a filled order.

**Solution:**
1. Check order status first
2. No action needed if already filled

## Intent Errors

### Intent Expired
```json
{
  "error": "Intent expired"
}
```

**Cause:** Intent passed its `expiresAt` time.

**Solution:**
1. Set reasonable expiry time
2. Submit new intent if needed

### Min Output Not Met
```json
{
  "error": "Cannot meet minimum output amount"
}
```

**Cause:** Market conditions can't satisfy `minOutputAmount`.

**Solution:**
1. Lower `minOutputAmount`
2. Wait for better market conditions
3. Use imperative swap for exact control

## Common Mistakes

### 1. Wrong Amount Format
```typescript
// ❌ Wrong - using decimal
const quote = await dflow_get_quote({
  amount: '1.5',  // Wrong!
  ...
});

// ✅ Correct - use smallest unit
const quote = await dflow_get_quote({
  amount: '1500000000',  // 1.5 SOL in lamports
  ...
});
```

### 2. Missing API Key
```typescript
// ❌ Wrong - no API key
const response = await fetch('https://quote-api.dflow.net/quote?...');

// ✅ Correct - include API key
const response = await fetch('https://quote-api.dflow.net/quote?...', {
  headers: { 'x-api-key': process.env.DFLOW_API_KEY }
});
```

### 3. Not Checking Price Impact
```typescript
// ❌ Wrong - not checking price impact
const quote = await dflow_get_quote({ ... });
await dflow_get_swap_transaction({ quoteResponse: quote, ... });

// ✅ Correct - check price impact first
const quote = await dflow_get_quote({ ... });
if (parseFloat(quote.priceImpactPct) > 1) {
  console.warn(`High price impact: ${quote.priceImpactPct}%`);
}
await dflow_get_swap_transaction({ quoteResponse: quote, ... });
```

### 4. Using Sync for Large Orders
```typescript
// ❌ Wrong - sync for large order
const order = await dflow_get_order({
  amount: '1000000000000',  // Large amount
  executionMode: 'sync',    // May fail or get bad price
  ...
});

// ✅ Correct - async for large orders
const order = await dflow_get_order({
  amount: '1000000000000',
  executionMode: 'async',   // Better execution
  ...
});

// Poll for completion
while (order.status === 'pending') {
  await sleep(1000);
  order = await dflow_get_order_status({ orderId: order.orderId });
}
```

### 5. Not Polling Intent Status
```typescript
// ❌ Wrong - submit and forget
const intent = await dflow_submit_intent({ ... });
// Never check if it filled!

// ✅ Correct - poll for status
const intent = await dflow_submit_intent({ ... });

const checkStatus = async () => {
  const status = await dflow_get_intent_status({ intentId: intent.intentId });
  if (status.status === 'filled') {
    console.log(`Filled! Got ${status.outputAmount}`);
  } else if (status.status === 'failed' || status.status === 'expired') {
    console.log(`Intent ${status.status}`);
  } else {
    setTimeout(checkStatus, 2000);
  }
};
checkStatus();
```

## Getting Help

1. Check [API Docs](https://pond.dflow.net/swap-api-reference/introduction)
2. Contact DFlow support
3. Join DFlow Discord
