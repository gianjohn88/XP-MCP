# BitPay API Errors

Common errors and their solutions.

## Authentication Errors

### 401 - Unauthorized
```json
{
  "error": "Unauthorized"
}
```

**Cause:** Invalid or missing API token.

**Solution:**
1. Verify API token is correct
2. Check token has required permissions
3. Ensure token is for correct environment (test vs production)

### 403 - Forbidden
```json
{
  "error": "Forbidden"
}
```

**Cause:** Token lacks required permissions.

**Solution:**
1. Check token facade (merchant, payout, etc.)
2. Verify token permissions in dashboard
3. Request appropriate token type

## Request Errors

### 400 - Bad Request
```json
{
  "error": "Invalid currency"
}
```

**Cause:** Invalid parameter value.

**Solution:**
1. Check currency code is valid
2. Verify required parameters
3. Check parameter formats

### 404 - Not Found
```json
{
  "error": "Invoice not found"
}
```

**Cause:** Resource doesn't exist.

**Solution:**
1. Verify invoice/payout/bill ID
2. Check you're using correct environment
3. Ensure resource hasn't been deleted

## Common Mistakes

### 1. Wrong Environment
```typescript
// ❌ Wrong - using test token in production
const client = new BitPayClient(testToken, false);

// ✅ Correct - match token to environment
const client = new BitPayClient(testToken, true);  // testnet=true
```

### 2. Missing Required Fields
```typescript
// ❌ Wrong - missing currency
const invoice = await bitpay_create_invoice({
  price: 100.00
});

// ✅ Correct - include required fields
const invoice = await bitpay_create_invoice({
  price: 100.00,
  currency: 'USD'
});
```

### 3. Invalid Currency Code
```typescript
// ❌ Wrong - invalid currency
const invoice = await bitpay_create_invoice({
  price: 100.00,
  currency: 'USDT'  // Not supported as invoice currency
});

// ✅ Correct - use supported currency
const invoice = await bitpay_create_invoice({
  price: 100.00,
  currency: 'USD'
});
```

### 4. Wrong Token Type
```typescript
// ❌ Wrong - using merchant token for payouts
const payout = await bitpay_create_payout({
  // ... using merchant token
});

// ✅ Correct - use payout token
// Set BITPAY_API_TOKEN to payout token for payout operations
```

### 5. Not Handling Webhook Signatures
```typescript
// ❌ Wrong - trusting webhook without verification
app.post('/webhook', (req, res) => {
  processPayment(req.body.data.id);
});

// ✅ Correct - verify webhook signature
app.post('/webhook', (req, res) => {
  const signature = req.headers['x-signature'];
  if (!verifySignature(req.body, signature)) {
    return res.status(401).send('Invalid signature');
  }
  processPayment(req.body.data.id);
});
```

## Invoice Status Handling

### Proper Status Flow
```typescript
// Handle all possible statuses
switch (invoice.status) {
  case 'new':
    // Awaiting payment
    break;
  case 'paid':
    // Payment received, awaiting confirmations
    break;
  case 'confirmed':
    // Payment confirmed
    break;
  case 'complete':
    // Payment complete - fulfill order
    fulfillOrder(invoice.orderId);
    break;
  case 'expired':
    // Invoice expired
    cancelOrder(invoice.orderId);
    break;
  case 'invalid':
    // Payment invalid
    handleInvalidPayment(invoice);
    break;
}
```

### Exception Statuses
```typescript
// Check for exception statuses
if (invoice.exceptionStatus) {
  switch (invoice.exceptionStatus) {
    case 'paidPartial':
      // Handle partial payment
      break;
    case 'paidOver':
      // Handle overpayment
      break;
    case 'paidLate':
      // Handle late payment
      break;
  }
}
```

## Rate Limits

BitPay has rate limits:
- 100 requests/minute (standard)
- 200 requests/minute (burst)

```typescript
// Implement rate limiting
const rateLimiter = {
  requests: 0,
  resetTime: Date.now() + 60000,
  
  async throttle() {
    if (Date.now() > this.resetTime) {
      this.requests = 0;
      this.resetTime = Date.now() + 60000;
    }
    
    if (this.requests >= 100) {
      const waitTime = this.resetTime - Date.now();
      await new Promise(r => setTimeout(r, waitTime));
    }
    
    this.requests++;
  }
};
```

## Getting Help

1. Check [API Docs](https://developer.bitpay.com/docs/getting-started)
2. Check [API Reference](https://developer.bitpay.com/reference)
3. Use [Test Environment](https://test.bitpay.com) for development
4. Contact BitPay support for account issues
