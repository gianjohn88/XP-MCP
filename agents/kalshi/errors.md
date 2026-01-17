# Kalshi API Errors

Common errors and their solutions.

## Authentication Errors

### 401 - Unauthorized
```json
{
  "error": "Unauthorized"
}
```

**Cause:** Invalid or missing authentication.

**Solution:**
1. Verify API key ID is correct
2. Check private key format
3. Verify signature generation
4. Check timestamp is current

### 403 - Forbidden
```json
{
  "error": "Forbidden"
}
```

**Cause:** Insufficient permissions.

**Solution:**
1. Check API key permissions
2. Verify account is approved for trading
3. Check if market is restricted

## Request Errors

### 400 - Bad Request
```json
{
  "error": "Invalid price"
}
```

**Cause:** Invalid parameter value.

**Solution:**
1. Check price is between 1-99 cents
2. Verify ticker format
3. Check required parameters

### 404 - Not Found
```json
{
  "error": "Market not found"
}
```

**Cause:** Resource doesn't exist.

**Solution:**
1. Verify market ticker
2. Check market hasn't been settled
3. Use correct environment (demo vs production)

### 422 - Unprocessable Entity
```json
{
  "error": "Insufficient balance"
}
```

**Cause:** Business logic error.

**Solution:**
1. Check account balance
2. Verify order parameters
3. Check position limits

## Common Mistakes

### 1. Wrong Price Format
```typescript
// ❌ Wrong - price as decimal
const order = await kalshi_create_order({
  ticker: 'KXBTC-24JAN01-T50000',
  action: 'buy',
  side: 'yes',
  type: 'limit',
  count: 10,
  yes_price: 0.50  // Wrong! Should be cents
});

// ✅ Correct - price in cents
const order = await kalshi_create_order({
  ticker: 'KXBTC-24JAN01-T50000',
  action: 'buy',
  side: 'yes',
  type: 'limit',
  count: 10,
  yes_price: 50  // 50 cents
});
```

### 2. Invalid Ticker Format
```typescript
// ❌ Wrong - incorrect format
const market = await kalshi_get_market({
  ticker: 'BTC-50000'  // Wrong format
});

// ✅ Correct - use full ticker
const market = await kalshi_get_market({
  ticker: 'KXBTC-24JAN01-T50000'  // Correct format
});
```

### 3. Missing Side for Limit Orders
```typescript
// ❌ Wrong - missing yes_price for limit order
const order = await kalshi_create_order({
  ticker: 'KXBTC-24JAN01-T50000',
  action: 'buy',
  side: 'yes',
  type: 'limit',
  count: 10
  // Missing yes_price!
});

// ✅ Correct - include price
const order = await kalshi_create_order({
  ticker: 'KXBTC-24JAN01-T50000',
  action: 'buy',
  side: 'yes',
  type: 'limit',
  count: 10,
  yes_price: 50
});
```

### 4. Wrong Environment
```typescript
// ❌ Wrong - using demo credentials in production
const client = new KalshiClient(demoApiKey, demoPrivateKey, false);

// ✅ Correct - match credentials to environment
const client = new KalshiClient(demoApiKey, demoPrivateKey, true);  // demo=true
```

### 5. Stale Timestamp
```typescript
// ❌ Wrong - using cached timestamp
const timestamp = '1704067200';  // Old timestamp

// ✅ Correct - use current timestamp
const timestamp = Math.floor(Date.now() / 1000).toString();
```

## Order Validation

### Price Validation
- Yes price must be 1-99 cents
- No price = 100 - Yes price
- Market orders don't require price

### Count Validation
- Must be positive integer
- Subject to position limits
- Subject to available balance

## Rate Limits

Kalshi has rate limits:
- 10 requests/second (standard)
- 100 requests/10 seconds (burst)

```typescript
// Implement rate limiting
let lastRequest = 0;
const minInterval = 100; // 100ms between requests

async function rateLimitedRequest(fn: () => Promise<any>) {
  const now = Date.now();
  const elapsed = now - lastRequest;
  
  if (elapsed < minInterval) {
    await new Promise(r => setTimeout(r, minInterval - elapsed));
  }
  
  lastRequest = Date.now();
  return fn();
}
```

## Getting Help

1. Check [API Docs](https://docs.kalshi.com/welcome)
2. Check [API Reference](https://trading-api.readme.io/reference)
3. Use [Demo Environment](https://demo.kalshi.co) for testing
4. Contact Kalshi support for account issues
