# Coinbase Exchange API Errors

Common errors and their solutions.

## Authentication Errors

### 401 - Unauthorized
```json
{
  "message": "Invalid API Key"
}
```

**Cause:** Invalid or missing API credentials.

**Solution:**
1. Check API key is correct
2. Verify API secret is correct
3. Ensure passphrase is correct
4. Check key hasn't been revoked

### Invalid signature
```json
{
  "message": "invalid signature"
}
```

**Cause:** Signature doesn't match.

**Solution:**
1. Verify secret key is correct
2. Check signature algorithm (HMAC-SHA256)
3. Ensure timestamp is current
4. Verify prehash string format

```typescript
// Correct prehash format
const prehash = timestamp + method + requestPath + body;
```

### Invalid timestamp
```json
{
  "message": "request timestamp expired"
}
```

**Cause:** Timestamp too old or in future.

**Solution:**
1. Use current server time
2. Sync system clock
3. Check timestamp format (seconds, not milliseconds)

## Order Errors

### 400 - Invalid order size
```json
{
  "message": "size is too small"
}
```

**Cause:** Order size below minimum.

**Solution:**
1. Check product's base_min_size
2. Increase order size

### 400 - Insufficient funds
```json
{
  "message": "Insufficient funds"
}
```

**Cause:** Not enough balance.

**Solution:**
1. Check account balance
2. Account for holds
3. Reduce order size

### 400 - Invalid price
```json
{
  "message": "price is invalid"
}
```

**Cause:** Price doesn't match increment.

**Solution:**
1. Check product's quote_increment
2. Round price to valid increment

### 404 - Order not found
```json
{
  "message": "order not found"
}
```

**Cause:** Order ID doesn't exist.

**Solution:**
1. Verify order ID is correct
2. Order may already be filled/cancelled

## Rate Limit Errors

### 429 - Rate limit exceeded
```json
{
  "message": "Rate limit exceeded"
}
```

**Cause:** Too many requests.

**Solution:**
1. Reduce request frequency
2. Implement exponential backoff
3. Use WebSocket for real-time data

## Common Mistakes

### 1. Wrong Product ID Format
```typescript
// ❌ Wrong - lowercase
const ticker = await coinbase_get_product_ticker({
  product_id: 'btc-usd'
});

// ✅ Correct - uppercase
const ticker = await coinbase_get_product_ticker({
  product_id: 'BTC-USD'
});
```

### 2. Missing Price for Limit Orders
```typescript
// ❌ Wrong - no price for limit order
const order = await coinbase_create_order({
  product_id: 'BTC-USD',
  side: 'buy',
  type: 'limit',
  size: '0.001',
  // price missing!
});

// ✅ Correct
const order = await coinbase_create_order({
  product_id: 'BTC-USD',
  side: 'buy',
  type: 'limit',
  size: '0.001',
  price: '50000',
});
```

### 3. Using Size and Funds Together
```typescript
// ❌ Wrong - both size and funds
const order = await coinbase_create_order({
  product_id: 'BTC-USD',
  side: 'buy',
  type: 'market',
  size: '0.001',
  funds: '100',  // Can't use both!
});

// ✅ Correct - use one or the other
const order = await coinbase_create_order({
  product_id: 'BTC-USD',
  side: 'buy',
  type: 'market',
  funds: '100',  // Buy $100 worth
});
```

### 4. Wrong Timestamp Format
```typescript
// ❌ Wrong - milliseconds
const timestamp = Date.now().toString();

// ✅ Correct - seconds
const timestamp = (Date.now() / 1000).toString();
```

### 5. Not Handling Partial Fills
```typescript
// ❌ Wrong - assuming full fill
const order = await coinbase_get_order({ order_id: '...' });
console.log(`Filled: ${order.size}`);

// ✅ Correct - check filled_size
const order = await coinbase_get_order({ order_id: '...' });
console.log(`Filled: ${order.filled_size} / ${order.size}`);
if (order.status === 'done' && order.filled_size !== order.size) {
  console.log('Partial fill!');
}
```

## Product Status Errors

### Trading disabled
```json
{
  "message": "Trading is disabled"
}
```

**Cause:** Product trading is disabled.

**Solution:**
1. Check product status
2. Wait for trading to resume
3. Use different product

### Post only mode
```json
{
  "message": "Post only mode"
}
```

**Cause:** Only maker orders allowed.

**Solution:**
1. Use limit orders with post_only: true
2. Wait for normal trading to resume

## Getting Help

1. Check [API Docs](https://docs.cdp.coinbase.com/exchange/docs/welcome)
2. Use [Sandbox](https://public.sandbox.exchange.coinbase.com) for testing
3. Check [Status Page](https://status.exchange.coinbase.com)
