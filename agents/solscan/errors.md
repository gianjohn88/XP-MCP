# Solscan API Errors

Common errors and their solutions.

## Authentication Errors

### 401 - Unauthorized
```json
{
  "success": false,
  "errors": {
    "code": 401,
    "message": "Unauthorized"
  }
}
```

**Cause:** Missing or invalid API key.

**Solution:**
1. Get API key from https://pro-api.solscan.io
2. Add to request header: `token: YOUR_API_KEY`
3. Check key hasn't expired

## Rate Limit Errors

### 429 - Too Many Requests
```json
{
  "success": false,
  "errors": {
    "code": 429,
    "message": "Rate limit exceeded"
  }
}
```

**Cause:** Exceeded rate limit for your plan.

**Solution:**
1. Implement exponential backoff
2. Check `Retry-After` header
3. Upgrade plan if needed
4. Cache responses where possible

```typescript
// Exponential backoff
async function withRetry(fn, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (error.status === 429 && i < maxRetries - 1) {
        const delay = Math.pow(2, i) * 1000;
        await new Promise(r => setTimeout(r, delay));
        continue;
      }
      throw error;
    }
  }
}
```

## Validation Errors

### 400 - Bad Request
```json
{
  "success": false,
  "errors": {
    "code": 400,
    "message": "Invalid address format"
  }
}
```

**Cause:** Invalid parameter format.

**Solution:**
1. Validate Solana addresses (base58, 32-44 chars)
2. Check required parameters are provided
3. Verify parameter types match schema

```typescript
// Validate Solana address
function isValidSolanaAddress(address: string): boolean {
  const base58Regex = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
  return base58Regex.test(address);
}
```

### 404 - Not Found
```json
{
  "success": false,
  "errors": {
    "code": 404,
    "message": "Account not found"
  }
}
```

**Cause:** Resource doesn't exist.

**Solution:**
1. Verify address/signature is correct
2. Account may not have any on-chain activity
3. Transaction may not be confirmed yet

## Data Errors

### Empty Response
```json
{
  "success": true,
  "data": []
}
```

**Cause:** No data matches query.

**Solution:**
1. Check filters aren't too restrictive
2. Verify address has activity
3. Try different time range
4. Check pagination (page might be beyond data)

### Missing Fields
Some fields may be null or missing for certain accounts/tokens.

**Solution:**
1. Always check for null/undefined
2. Use optional chaining: `data?.field`
3. Provide defaults: `data.field ?? 'N/A'`

## Common Mistakes

### 1. Using Wrong Address Type
```typescript
// ❌ Wrong - using token account instead of mint
const token = await solscan_token_meta({
  address: 'TokenAccountAddress...'  // This is a token account, not mint
});

// ✅ Correct - use mint address
const token = await solscan_token_meta({
  address: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'  // USDC mint
});
```

### 2. Forgetting Pagination
```typescript
// ❌ Wrong - only gets first page
const transfers = await solscan_account_transfer({ address });

// ✅ Correct - handle pagination
let page = 1;
let allTransfers = [];
while (true) {
  const result = await solscan_account_transfer({ 
    address, 
    page, 
    page_size: 100 
  });
  allTransfers.push(...result.data);
  if (result.data.length < 100) break;
  page++;
}
```

### 3. Not Handling Decimals
```typescript
// ❌ Wrong - raw amount without decimals
console.log(`Balance: ${token.amount}`);

// ✅ Correct - divide by 10^decimals
const balance = token.amount / Math.pow(10, token.token_decimals);
console.log(`Balance: ${balance}`);
```

### 4. Caching Prices Too Long
```typescript
// ❌ Wrong - caching price for hours
const cachedPrice = cache.get(tokenAddress, { ttl: 3600000 });

// ✅ Correct - short TTL for prices
const cachedPrice = cache.get(tokenAddress, { ttl: 30000 }); // 30 seconds
```

## Error Response Format

All errors follow this format:
```typescript
interface ErrorResponse {
  success: false;
  errors: {
    code: number;    // HTTP status code
    message: string; // Human-readable message
  };
}
```

## Public API Specific Errors

The Public API (`https://public-api.solscan.io`) has different rate limits and behaviors.

### Rate Limits
- **150 requests / 30 seconds**
- **100,000 requests / day**

### Common Public API Errors

#### Rate Limited
```json
{
  "error": "Too many requests"
}
```

**Solution:** Wait 30 seconds before retrying. The public API has stricter limits than the Pro API.

#### Endpoint Not Available
Some endpoints are Pro API only:
- `/account/portfolio` - Use Pro API
- `/account/defi/activities` - Use Pro API
- `/token/trending` - Use Pro API
- `/nft/*` - Use Pro API

**Solution:** Use `solscan_public_*` tools for basic queries, or get a Pro API key for advanced features.

### Public vs Pro API Comparison

| Feature | Public API | Pro API |
|---------|------------|---------|
| Auth Required | No | Yes |
| Rate Limit | 150/30s | Plan-based |
| Endpoints | ~15 | 60+ |
| DeFi Activities | ❌ | ✅ |
| Portfolio | ❌ | ✅ |
| NFT Data | ❌ | ✅ |
| Export | ❌ | ✅ |
| Historical Data | Limited | Full |

### Reference
- [Public API Rust Wrapper](https://github.com/DerZwergGimli/solscan-api)
- [Public API Docs](https://public-api.solscan.io/documentation)

## Getting Help

1. Check [Pro API Docs](https://pro-api.solscan.io/pro-api-docs/v2.0)
2. Check [Public API Docs](https://public-api.solscan.io/documentation)
3. Check [Status Page](https://status.solscan.io)
4. Contact support via dashboard
