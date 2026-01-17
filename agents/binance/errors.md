# Binance API Errors

Common errors and their solutions.

## Authentication Errors

### -2014 API-key format invalid
```json
{
  "code": -2014,
  "msg": "API-key format invalid."
}
```

**Cause:** Invalid or missing API key.

**Solution:**
1. Check API key is correct
2. Ensure `X-MBX-APIKEY` header is set
3. Verify key has required permissions

### -2015 Invalid API-key, IP, or permissions
```json
{
  "code": -2015,
  "msg": "Invalid API-key, IP, or permissions for action."
}
```

**Cause:** API key doesn't have required permissions or IP not whitelisted.

**Solution:**
1. Enable required permissions (Read, Spot Trading)
2. Add your IP to whitelist
3. Check key hasn't been deleted

### -1022 Signature for this request is not valid
```json
{
  "code": -1022,
  "msg": "Signature for this request is not valid."
}
```

**Cause:** Invalid signature.

**Solution:**
1. Verify secret key is correct
2. Ensure timestamp is current
3. Check signature algorithm (HMAC-SHA256)
4. Verify query string encoding

```typescript
// Correct signing
const queryString = 'symbol=BTCUSDT&side=BUY&type=LIMIT&...&timestamp=1234567890';
const signature = crypto.createHmac('sha256', secretKey).update(queryString).digest('hex');
```

## Order Errors

### -1013 Filter failure: MIN_NOTIONAL
```json
{
  "code": -1013,
  "msg": "Filter failure: MIN_NOTIONAL"
}
```

**Cause:** Order value below minimum.

**Solution:**
1. Check symbol's MIN_NOTIONAL filter
2. Increase order quantity or price
3. Most pairs require minimum ~$10 notional

### -1013 Filter failure: LOT_SIZE
```json
{
  "code": -1013,
  "msg": "Filter failure: LOT_SIZE"
}
```

**Cause:** Invalid quantity precision or step size.

**Solution:**
1. Check symbol's LOT_SIZE filter
2. Round quantity to valid step size
3. Ensure quantity is within min/max

```typescript
// Check filters
const info = await binance_get_exchange_info({ symbol: 'BTCUSDT' });
const lotSize = info.symbols[0].filters.find(f => f.filterType === 'LOT_SIZE');
// { minQty: "0.00001", maxQty: "9000", stepSize: "0.00001" }
```

### -1013 Filter failure: PRICE_FILTER
```json
{
  "code": -1013,
  "msg": "Filter failure: PRICE_FILTER"
}
```

**Cause:** Invalid price precision or tick size.

**Solution:**
1. Check symbol's PRICE_FILTER
2. Round price to valid tick size

### -2010 New order rejected
```json
{
  "code": -2010,
  "msg": "New order rejected: insufficient balance"
}
```

**Cause:** Not enough balance.

**Solution:**
1. Check account balance
2. Account for fees
3. Reduce order size

### -2011 Unknown order sent
```json
{
  "code": -2011,
  "msg": "Unknown order sent."
}
```

**Cause:** Order doesn't exist.

**Solution:**
1. Verify order ID is correct
2. Order may already be filled/cancelled

## Rate Limit Errors

### -1003 Too many requests
```json
{
  "code": -1003,
  "msg": "Too many requests; please use the websocket for live updates."
}
```

**Cause:** Rate limit exceeded.

**Solution:**
1. Reduce request frequency
2. Check `X-MBX-USED-WEIGHT-1M` header
3. Use WebSocket for real-time data
4. Implement exponential backoff

### -1015 Too many orders
```json
{
  "code": -1015,
  "msg": "Too many orders."
}
```

**Cause:** Order rate limit exceeded.

**Solution:**
1. Max 100 orders per 10 seconds
2. Max 200,000 orders per 24 hours
3. Reduce order frequency

## Timestamp Errors

### -1021 Timestamp outside recvWindow
```json
{
  "code": -1021,
  "msg": "Timestamp for this request was 1000ms ahead of the server's time."
}
```

**Cause:** Clock sync issue.

**Solution:**
1. Sync system clock with NTP
2. Get server time first
3. Increase recvWindow (max 60000)

```typescript
// Sync with server time
const serverTime = await binance_get_server_time();
const offset = serverTime.serverTime - Date.now();
// Use offset for subsequent requests
```

## Common Mistakes

### 1. Wrong Symbol Format
```typescript
// ❌ Wrong
const price = await binance_get_ticker_price({ symbol: 'BTC/USDT' });
const price = await binance_get_ticker_price({ symbol: 'btcusdt' });

// ✅ Correct
const price = await binance_get_ticker_price({ symbol: 'BTCUSDT' });
```

### 2. Missing Required Parameters
```typescript
// ❌ Wrong - missing timeInForce for LIMIT
const order = await binance_create_order({
  symbol: 'BTCUSDT',
  side: 'BUY',
  type: 'LIMIT',
  quantity: '0.001',
  price: '50000'
});

// ✅ Correct
const order = await binance_create_order({
  symbol: 'BTCUSDT',
  side: 'BUY',
  type: 'LIMIT',
  timeInForce: 'GTC',
  quantity: '0.001',
  price: '50000'
});
```

### 3. Using Strings vs Numbers
```typescript
// ❌ Wrong - quantity as number
const order = await binance_create_order({
  quantity: 0.001,  // Should be string!
  price: 50000,     // Should be string!
  ...
});

// ✅ Correct - use strings for amounts
const order = await binance_create_order({
  quantity: '0.001',
  price: '50000',
  ...
});
```

### 4. Not Checking Filters
```typescript
// ❌ Wrong - not checking filters
const order = await binance_create_order({
  quantity: '0.000001',  // May be below minQty!
  ...
});

// ✅ Correct - check filters first
const info = await binance_get_exchange_info({ symbol: 'BTCUSDT' });
const lotSize = info.symbols[0].filters.find(f => f.filterType === 'LOT_SIZE');
// Validate quantity against lotSize.minQty, maxQty, stepSize
```

### 5. Ignoring Partial Fills
```typescript
// ❌ Wrong - assuming full fill
const order = await binance_create_order({ ... });
console.log(`Filled: ${order.origQty}`);

// ✅ Correct - check actual fill
const order = await binance_create_order({ ... });
console.log(`Filled: ${order.executedQty} of ${order.origQty}`);
if (order.status === 'PARTIALLY_FILLED') {
  // Handle partial fill
}
```

## Getting Help

1. Check [API Docs](https://developers.binance.com/docs/binance-spot-api-docs/rest-api)
2. Check [Error Codes](https://developers.binance.com/docs/binance-spot-api-docs/errors)
3. Use [Testnet](https://testnet.binance.vision) for testing
