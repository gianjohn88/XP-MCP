# Lighter API Errors

Common errors and solutions.

## Authentication Errors

### 401 - Unauthorized
**Cause:** Invalid or missing authentication.
**Solution:** Verify wallet address and signature.

## Request Errors

### 400 - Bad Request
**Cause:** Invalid parameters.
**Solution:** Check order parameters, market ID format.

### 404 - Not Found
**Cause:** Resource doesn't exist.
**Solution:** Verify market ID or order ID.

## Common Mistakes

### Wrong Market ID Format
```typescript
// ❌ Wrong
const orderbook = await lighter_get_orderbook({ marketId: 'ETHUSDC' });

// ✅ Correct
const orderbook = await lighter_get_orderbook({ marketId: 'ETH-USDC' });
```

### Missing Price for Limit Orders
```typescript
// ❌ Wrong
const order = await lighter_create_order({
  marketId: 'ETH-USDC',
  side: 'buy',
  type: 'limit',
  size: '1.0'
  // Missing price!
});

// ✅ Correct
const order = await lighter_create_order({
  marketId: 'ETH-USDC',
  side: 'buy',
  type: 'limit',
  price: '2000.00',
  size: '1.0'
});
```
