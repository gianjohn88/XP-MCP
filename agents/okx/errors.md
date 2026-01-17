# OKX API Errors

Common errors and their solutions.

## Authentication Errors

### 50111 - Invalid API key
```json
{
  "code": "50111",
  "msg": "Invalid API key"
}
```

**Cause:** Invalid or missing API key.

**Solution:**
1. Check API key is correct
2. Ensure key hasn't expired
3. Verify key has required permissions

### 50113 - Invalid signature
```json
{
  "code": "50113",
  "msg": "Invalid signature"
}
```

**Cause:** Signature doesn't match.

**Solution:**
1. Verify secret key is correct
2. Check signature algorithm (HMAC-SHA256)
3. Ensure timestamp is ISO 8601 format
4. Verify prehash string format

```typescript
// Correct prehash format
const prehash = timestamp + method + requestPath + body;
```

### 50114 - Invalid passphrase
```json
{
  "code": "50114",
  "msg": "Invalid passphrase"
}
```

**Cause:** Wrong passphrase.

**Solution:**
1. Verify passphrase is correct
2. Passphrase is set when creating API key

### 50102 - Timestamp expired
```json
{
  "code": "50102",
  "msg": "Timestamp request expired"
}
```

**Cause:** Timestamp too old.

**Solution:**
1. Use current server time
2. Sync system clock
3. Use ISO 8601 format

## Order Errors

### 51000 - Parameter error
```json
{
  "code": "51000",
  "msg": "Parameter xxx error"
}
```

**Cause:** Invalid parameter value.

**Solution:**
1. Check parameter format
2. Verify required parameters
3. Check enum values

### 51008 - Insufficient balance
```json
{
  "code": "51008",
  "msg": "Insufficient balance"
}
```

**Cause:** Not enough balance.

**Solution:**
1. Check account balance
2. Account for margin requirements
3. Reduce order size

### 51020 - Order size too small
```json
{
  "code": "51020",
  "msg": "Order size too small"
}
```

**Cause:** Order size below minimum.

**Solution:**
1. Check instrument's minSz
2. Increase order size

### 51121 - Order does not exist
```json
{
  "code": "51121",
  "msg": "Order does not exist"
}
```

**Cause:** Order ID not found.

**Solution:**
1. Verify order ID is correct
2. Order may already be filled/cancelled

## Position Errors

### 51010 - Position does not exist
```json
{
  "code": "51010",
  "msg": "Position does not exist"
}
```

**Cause:** No position for instrument.

**Solution:**
1. Check position exists
2. Verify instrument ID

### 51011 - Reduce only order rejected
```json
{
  "code": "51011",
  "msg": "Reduce only order rejected"
}
```

**Cause:** No position to reduce.

**Solution:**
1. Check current position
2. Remove reduceOnly flag if opening new position

## Rate Limit Errors

### 50011 - Rate limit exceeded
```json
{
  "code": "50011",
  "msg": "Rate limit exceeded"
}
```

**Cause:** Too many requests.

**Solution:**
1. Reduce request frequency
2. Implement exponential backoff
3. Use WebSocket for real-time data

## Common Mistakes

### 1. Wrong Trade Mode
```typescript
// ❌ Wrong - using cash for perpetual
const order = await okx_create_order({
  instId: 'BTC-USDT-SWAP',
  tdMode: 'cash',  // Wrong for perpetual!
  ...
});

// ✅ Correct - use cross or isolated
const order = await okx_create_order({
  instId: 'BTC-USDT-SWAP',
  tdMode: 'cross',
  ...
});
```

### 2. Missing Price for Limit Orders
```typescript
// ❌ Wrong - no price for limit order
const order = await okx_create_order({
  ordType: 'limit',
  sz: '0.001',
  // px missing!
});

// ✅ Correct
const order = await okx_create_order({
  ordType: 'limit',
  sz: '0.001',
  px: '50000',
});
```

### 3. Wrong Instrument ID Format
```typescript
// ❌ Wrong - wrong format
const ticker = await okx_get_ticker({
  instId: 'BTCUSDT'  // Wrong!
});

// ✅ Correct - use hyphen separator
const ticker = await okx_get_ticker({
  instId: 'BTC-USDT'
});

// For perpetuals
const ticker = await okx_get_ticker({
  instId: 'BTC-USDT-SWAP'
});
```

### 4. Not Setting Leverage First
```typescript
// ❌ Wrong - trading without setting leverage
const order = await okx_create_order({
  instId: 'BTC-USDT-SWAP',
  ...
});

// ✅ Correct - set leverage first
await okx_set_leverage({
  instId: 'BTC-USDT-SWAP',
  lever: '10',
  mgnMode: 'cross',
});
const order = await okx_create_order({ ... });
```

### 5. Wrong Position Side
```typescript
// ❌ Wrong - not specifying position side in hedge mode
const order = await okx_create_order({
  instId: 'BTC-USDT-SWAP',
  side: 'buy',
  // posSide missing in hedge mode!
});

// ✅ Correct - specify position side
const order = await okx_create_order({
  instId: 'BTC-USDT-SWAP',
  side: 'buy',
  posSide: 'long',
});
```

## Getting Help

1. Check [API Docs](https://www.okx.com/docs-v5/en/)
2. Enable demo trading for testing
3. Check [Error Codes](https://www.okx.com/docs-v5/en/#error-code)
