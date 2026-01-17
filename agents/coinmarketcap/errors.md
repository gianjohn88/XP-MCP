# CoinMarketCap API Errors

Common errors and their solutions.

## Authentication Errors

### 401 - API key invalid
```json
{
  "status": {
    "error_code": 1001,
    "error_message": "API key invalid"
  }
}
```

**Cause:** Invalid or missing API key.

**Solution:**
1. Check API key is correct
2. Ensure key is in `X-CMC_PRO_API_KEY` header
3. Verify key hasn't been revoked

### 401 - API key missing
```json
{
  "status": {
    "error_code": 1002,
    "error_message": "API key missing"
  }
}
```

**Cause:** No API key provided.

**Solution:**
1. Add `X-CMC_PRO_API_KEY` header
2. Check environment variable is set

## Rate Limit Errors

### 429 - Rate limit exceeded
```json
{
  "status": {
    "error_code": 1008,
    "error_message": "You've exceeded your API Key's HTTP request rate limit"
  }
}
```

**Cause:** Too many requests per minute.

**Solution:**
1. Reduce request frequency
2. Implement exponential backoff
3. Upgrade plan for higher limits

### 429 - Daily credit limit exceeded
```json
{
  "status": {
    "error_code": 1009,
    "error_message": "You've exceeded your API Key's daily rate limit"
  }
}
```

**Cause:** Daily credit limit reached.

**Solution:**
1. Wait until daily reset
2. Upgrade plan for more credits
3. Optimize API usage

## Request Errors

### 400 - Invalid value
```json
{
  "status": {
    "error_code": 400,
    "error_message": "Invalid value for 'id'"
  }
}
```

**Cause:** Invalid parameter value.

**Solution:**
1. Check parameter format
2. Use valid IDs/symbols
3. Verify parameter types

### 400 - Missing parameter
```json
{
  "status": {
    "error_code": 400,
    "error_message": "At least one 'id' or 'symbol' is required"
  }
}
```

**Cause:** Required parameter missing.

**Solution:**
1. Provide required parameters
2. Check API documentation

## Plan Restriction Errors

### 402 - Endpoint not available
```json
{
  "status": {
    "error_code": 1006,
    "error_message": "Your API Key subscription plan doesn't support this endpoint"
  }
}
```

**Cause:** Endpoint requires higher plan.

**Solution:**
1. Check plan requirements
2. Upgrade plan if needed
3. Use alternative endpoint

### 402 - Historical data not available
```json
{
  "status": {
    "error_code": 1007,
    "error_message": "Your API Key subscription plan doesn't support historical data"
  }
}
```

**Cause:** Historical data requires paid plan.

**Solution:**
1. Upgrade to Hobbyist or higher
2. Use latest data endpoints instead

## Common Mistakes

### 1. Wrong ID vs Symbol
```typescript
// ❌ Wrong - using symbol where ID expected
const data = await cmc_get_metadata({
  id: 'BTC'  // Wrong! ID should be number
});

// ✅ Correct - use symbol parameter
const data = await cmc_get_metadata({
  symbol: 'BTC'
});

// ✅ Or use numeric ID
const data = await cmc_get_metadata({
  id: '1'  // BTC's CMC ID
});
```

### 2. Not Handling Multiple Results
```typescript
// ❌ Wrong - assuming single result
const data = await cmc_get_quotes({ symbol: 'BTC' });
console.log(data.price);  // Wrong!

// ✅ Correct - data is keyed by symbol
const data = await cmc_get_quotes({ symbol: 'BTC' });
console.log(data.BTC.quote.USD.price);
```

### 3. Exceeding Limits
```typescript
// ❌ Wrong - requesting too many
const data = await cmc_get_listings({
  limit: 10000  // Max is 5000!
});

// ✅ Correct - respect limits
const data = await cmc_get_listings({
  limit: 5000
});
```

### 4. Wrong Convert Currency
```typescript
// ❌ Wrong - invalid currency
const data = await cmc_get_quotes({
  symbol: 'BTC',
  convert: 'USDT'  // Not a fiat currency!
});

// ✅ Correct - use fiat or supported crypto
const data = await cmc_get_quotes({
  symbol: 'BTC',
  convert: 'USD'
});
```

### 5. Not Checking Credits
```typescript
// ❌ Wrong - not monitoring usage
// Making many calls without checking credits

// ✅ Correct - monitor usage
const keyInfo = await cmc_get_key_info();
console.log(`Credits left: ${keyInfo.usage.current_day.credits_left}`);
```

## Credit Costs

| Endpoint | Credits |
|----------|---------|
| /cryptocurrency/listings/latest | 1 |
| /cryptocurrency/quotes/latest | 1 |
| /cryptocurrency/info | 1 |
| /cryptocurrency/ohlcv/historical | 1+ |
| /global-metrics/quotes/latest | 1 |
| /tools/price-conversion | 1 |

## Getting Help

1. Check [API Docs](https://coinmarketcap.com/api/documentation/v1/)
2. Use [Sandbox](https://sandbox-api.coinmarketcap.com) for testing
3. Monitor usage in [Dashboard](https://pro.coinmarketcap.com/account)
