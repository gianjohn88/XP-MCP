# Polymarket API Error Reference

Common errors you'll encounter and how to handle them.

## Authentication Errors

### 401 Unauthorized
**Cause**: Invalid or expired API credentials

**Solutions**:
1. Verify API key, secret, and passphrase are correct
2. Check timestamp is within 30 seconds of server time
3. Verify HMAC signature calculation
4. Ensure all required headers are present

```typescript
// Check your signature calculation
const timestamp = Math.floor(Date.now() / 1000).toString();
const message = timestamp + method + path + body;
const signature = crypto.createHmac('sha256', apiSecret).update(message).digest('hex');
```

### 403 Forbidden
**Cause**: Account restrictions or geo-blocking

**Solutions**:
1. Check if your account has trading enabled
2. Verify you're not in a restricted jurisdiction
3. Contact Polymarket support if issue persists

---

## Order Errors

### `insufficient_balance`
**Cause**: Not enough USDC to place order

**Solutions**:
1. Check balance before placing orders
2. Account for existing open orders
3. Deposit more USDC to your Polymarket wallet

```typescript
// Always check balance first
const balance = await client.getBalance();
const orderCost = price * size;
if (balance < orderCost) {
  throw new Error(`Insufficient balance: have ${balance}, need ${orderCost}`);
}
```

### `invalid_price`
**Cause**: Price outside valid range (0.01 - 0.99)

**Solutions**:
1. Ensure price is between 0.01 and 0.99
2. Don't use 0 or 1 as prices
3. Round to appropriate decimal places

```typescript
// Validate price
if (price <= 0 || price >= 1) {
  throw new Error('Price must be between 0.01 and 0.99');
}
```

### `invalid_size`
**Cause**: Order size is zero, negative, or exceeds limits

**Solutions**:
1. Ensure size is positive
2. Check minimum order size (usually 1 share)
3. Check maximum order size limits

### `market_closed`
**Cause**: Attempting to trade on resolved/closed market

**Solutions**:
1. Check market status before trading
2. Handle gracefully in your code

```typescript
const market = await fetchMarket(marketId);
if (market.status !== 'open') {
  throw new Error(`Market is ${market.status}, cannot trade`);
}
```

### `order_not_found`
**Cause**: Trying to cancel non-existent order

**Solutions**:
1. Verify order ID is correct
2. Check if order was already filled/canceled
3. Refresh your order list

---

## Rate Limiting

### 429 Too Many Requests
**Cause**: Exceeded rate limits

**Rate Limits**:
- Public endpoints: 100 requests/minute
- Authenticated endpoints: 300 requests/minute
- WebSocket: 1 connection per API key

**Solutions**:
1. Implement exponential backoff
2. Cache responses where appropriate
3. Batch requests when possible

```typescript
async function withRetry<T>(fn: () => Promise<T>, maxRetries = 3): Promise<T> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (error.status === 429 && i < maxRetries - 1) {
        const delay = Math.pow(2, i) * 1000; // 1s, 2s, 4s
        await new Promise(r => setTimeout(r, delay));
        continue;
      }
      throw error;
    }
  }
  throw new Error('Max retries exceeded');
}
```

---

## Network Errors

### `ECONNREFUSED` / `ETIMEDOUT`
**Cause**: Network connectivity issues

**Solutions**:
1. Check internet connection
2. Verify API endpoints are correct
3. Check if Polymarket is experiencing downtime

### `ENOTFOUND`
**Cause**: DNS resolution failed

**Solutions**:
1. Verify endpoint URLs
2. Check DNS settings
3. Try using IP addresses directly (not recommended for production)

---

## Data Errors

### Empty Orderbook
**Cause**: No liquidity for the token

**Solutions**:
1. Check if market is active
2. Try a different token (YES vs NO)
3. Market may have low liquidity

```typescript
const orderbook = await fetchOrderbook(tokenId);
if (orderbook.bids.length === 0 && orderbook.asks.length === 0) {
  console.warn('No liquidity available for this token');
}
```

### Invalid Token ID
**Cause**: Token ID doesn't exist or is malformed

**Solutions**:
1. Get token IDs from market data, don't hardcode
2. Verify the token belongs to an active market
3. Check for typos in the token ID

```typescript
// Always get token IDs from market data
const market = await fetchMarket(marketId);
const yesTokenId = market.tokens[0].token_id;
const noTokenId = market.tokens[1].token_id;
```

---

## WebSocket Errors

### Connection Dropped
**Cause**: Network issues or server-side disconnect

**Solutions**:
1. Implement automatic reconnection
2. Use exponential backoff for reconnects
3. Resubscribe to channels after reconnect

```typescript
class WebSocketClient {
  private reconnectAttempts = 0;
  private maxReconnects = 5;
  
  private async reconnect() {
    if (this.reconnectAttempts >= this.maxReconnects) {
      throw new Error('Max reconnection attempts exceeded');
    }
    
    const delay = Math.pow(2, this.reconnectAttempts) * 1000;
    await new Promise(r => setTimeout(r, delay));
    
    this.reconnectAttempts++;
    await this.connect();
  }
}
```

### Invalid Subscription
**Cause**: Subscribing to invalid channel or token

**Solutions**:
1. Verify channel names are correct
2. Check token IDs are valid
3. Review WebSocket documentation

---

## Debugging Tips

### Enable Debug Logging
```typescript
// Set environment variable
process.env.DEBUG = 'polymarket:*';

// Or use verbose logging
const client = new ClobClient(host, chainId, wallet, creds, {
  verbose: true
});
```

### Inspect Raw Responses
```typescript
const response = await fetch(url);
console.log('Status:', response.status);
console.log('Headers:', Object.fromEntries(response.headers));
const text = await response.text();
console.log('Body:', text);
```

### Verify Signatures
```typescript
// Log signature components for debugging
console.log('Timestamp:', timestamp);
console.log('Method:', method);
console.log('Path:', path);
console.log('Body:', body);
console.log('Message:', message);
console.log('Signature:', signature);
```
