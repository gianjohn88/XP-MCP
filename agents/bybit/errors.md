# Bybit API Errors

Common errors and their solutions.

## Authentication Errors

### 10003 - Invalid API key
```json
{
  "retCode": 10003,
  "retMsg": "Invalid api_key"
}
```

**Cause:** Invalid or missing API key.

**Solution:**
1. Check API key is correct
2. Ensure key hasn't expired
3. Verify key has required permissions

### 10004 - Invalid sign
```json
{
  "retCode": 10004,
  "retMsg": "error sign"
}
```

**Cause:** Invalid signature.

**Solution:**
1. Verify secret key is correct
2. Check signature algorithm
3. Ensure timestamp is current
4. Verify pre-sign string format

```typescript
// Correct pre-sign format
const preSign = timestamp + apiKey + recvWindow + queryString;
```

### 10005 - Permission denied
```json
{
  "retCode": 10005,
  "retMsg": "Permission denied"
}
```

**Cause:** API key lacks required permissions.

**Solution:**
1. Enable required permissions in API settings
2. Check IP whitelist if enabled

## Order Errors

### 110001 - Order does not exist
```json
{
  "retCode": 110001,
  "retMsg": "Order does not exist"
}
```

**Cause:** Order ID not found.

**Solution:**
1. Verify order ID is correct
2. Order may already be filled/cancelled

### 110007 - Insufficient balance
```json
{
  "retCode": 110007,
  "retMsg": "Insufficient available balance"
}
```

**Cause:** Not enough balance for order.

**Solution:**
1. Check wallet balance
2. Account for margin requirements
3. Reduce order size

### 110012 - Order qty too small
```json
{
  "retCode": 110012,
  "retMsg": "Order qty too small"
}
```

**Cause:** Order quantity below minimum.

**Solution:**
1. Check instrument's minOrderQty
2. Increase order quantity

### 110013 - Order qty too large
```json
{
  "retCode": 110013,
  "retMsg": "Order qty too large"
}
```

**Cause:** Order quantity above maximum.

**Solution:**
1. Check instrument's maxOrderQty
2. Split into multiple orders

### 110017 - Reduce only order rejected
```json
{
  "retCode": 110017,
  "retMsg": "Reduce only order rejected"
}
```

**Cause:** No position to reduce.

**Solution:**
1. Check current position
2. Remove reduceOnly flag if opening new position

## Position Errors

### 110025 - Position mode not match
```json
{
  "retCode": 110025,
  "retMsg": "Position mode not match"
}
```

**Cause:** Order doesn't match position mode.

**Solution:**
1. Check position mode (one-way vs hedge)
2. Set correct positionIdx for hedge mode

### 110026 - Leverage not modified
```json
{
  "retCode": 110026,
  "retMsg": "Leverage not modified"
}
```

**Cause:** Leverage already set to requested value.

**Solution:**
1. This is not really an error
2. Leverage is already correct

## Rate Limit Errors

### 10006 - Too many requests
```json
{
  "retCode": 10006,
  "retMsg": "Too many requests"
}
```

**Cause:** Rate limit exceeded.

**Solution:**
1. Reduce request frequency
2. Implement exponential backoff
3. Use WebSocket for real-time data

## Common Mistakes

### 1. Wrong Category
```typescript
// ❌ Wrong - using spot category for perpetual
const order = await bybit_create_order({
  category: 'spot',
  symbol: 'BTCUSDT',  // This is perpetual symbol
  ...
});

// ✅ Correct - use linear for USDT perpetuals
const order = await bybit_create_order({
  category: 'linear',
  symbol: 'BTCUSDT',
  ...
});
```

### 2. Missing Price for Limit Orders
```typescript
// ❌ Wrong - no price for limit order
const order = await bybit_create_order({
  orderType: 'Limit',
  qty: '0.001',
  // price missing!
});

// ✅ Correct
const order = await bybit_create_order({
  orderType: 'Limit',
  qty: '0.001',
  price: '50000',
});
```

### 3. Wrong Side Case
```typescript
// ❌ Wrong - lowercase
const order = await bybit_create_order({
  side: 'buy',  // Wrong!
  ...
});

// ✅ Correct - capitalized
const order = await bybit_create_order({
  side: 'Buy',
  ...
});
```

### 4. Not Setting Leverage First
```typescript
// ❌ Wrong - trading without setting leverage
const order = await bybit_create_order({ ... });

// ✅ Correct - set leverage first
await bybit_set_leverage({
  category: 'linear',
  symbol: 'BTCUSDT',
  buyLeverage: '10',
  sellLeverage: '10',
});
const order = await bybit_create_order({ ... });
```

### 5. Ignoring Position Mode
```typescript
// ❌ Wrong - not considering position mode
const order = await bybit_create_order({
  side: 'Buy',
  ...
});

// ✅ Correct - check position mode
// For hedge mode, set positionIdx:
// 0 = one-way mode
// 1 = hedge mode buy side
// 2 = hedge mode sell side
const order = await bybit_create_order({
  side: 'Buy',
  positionIdx: 1,  // For hedge mode
  ...
});
```

## Getting Help

1. Check [API Docs](https://bybit-exchange.github.io/docs/v5/intro)
2. Use [Testnet](https://testnet.bybit.com) for testing
3. Check [Error Codes](https://bybit-exchange.github.io/docs/v5/error)
