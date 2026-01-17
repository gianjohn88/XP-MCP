# Hyperliquid API Errors

Common errors and their solutions.

## Request Errors

### Invalid user address
```json
{
  "error": "Invalid user address"
}
```

**Cause:** Malformed Ethereum address.

**Solution:**
1. Ensure address starts with 0x
2. Verify address is 42 characters
3. Check for typos

### Invalid coin
```json
{
  "error": "Invalid coin"
}
```

**Cause:** Unknown asset symbol.

**Solution:**
1. Use `hyperliquid_get_meta` to get valid symbols
2. Symbols are case-sensitive (BTC, not btc)

### Invalid interval
```json
{
  "error": "Invalid interval"
}
```

**Cause:** Unknown candle interval.

**Solution:**
Valid intervals: 1m, 3m, 5m, 15m, 30m, 1h, 2h, 4h, 6h, 12h, 1d, 3d, 1w, 1M

## Trading Errors

### Insufficient margin
```json
{
  "error": "Insufficient margin"
}
```

**Cause:** Not enough balance for order.

**Solution:**
1. Check account balance
2. Reduce order size
3. Reduce leverage

### Order size too small
```json
{
  "error": "Order size too small"
}
```

**Cause:** Order below minimum size.

**Solution:**
1. Check asset's szDecimals in metadata
2. Increase order size

### Invalid signature
```json
{
  "error": "Invalid signature"
}
```

**Cause:** EIP-712 signature verification failed.

**Solution:**
1. Verify private key is correct
2. Check signature format
3. Ensure nonce is unique

### Order not found
```json
{
  "error": "Order not found"
}
```

**Cause:** Order ID doesn't exist.

**Solution:**
1. Verify order ID is correct
2. Order may already be filled/cancelled

## Rate Limit Errors

### Rate limit exceeded
```json
{
  "error": "Rate limit exceeded"
}
```

**Cause:** Too many requests.

**Solution:**
1. Reduce request frequency
2. Check rate limit with `hyperliquid_get_user_rate_limit`
3. Use WebSocket for real-time data

## Common Mistakes

### 1. Wrong Asset Index
```typescript
// ❌ Wrong - using symbol instead of index
const order = {
  a: 'BTC',  // Wrong! Should be number
  ...
};

// ✅ Correct - use asset index
const meta = await hyperliquid_get_meta();
const btcIndex = meta.universe.findIndex(u => u.name === 'BTC');
const order = {
  a: btcIndex,  // e.g., 0
  ...
};
```

### 2. Wrong Side Format
```typescript
// ❌ Wrong - using string
const order = {
  b: 'buy',  // Wrong!
  ...
};

// ✅ Correct - use boolean
const order = {
  b: true,  // true = buy, false = sell
  ...
};
```

### 3. Missing Signature
```typescript
// ❌ Wrong - no signature
const response = await fetch('/exchange', {
  body: JSON.stringify({ action: { ... } })
});

// ✅ Correct - include signature
const response = await fetch('/exchange', {
  body: JSON.stringify({
    action: { ... },
    nonce: Date.now(),
    signature: { r, s, v }
  })
});
```

### 4. Wrong Time Format
```typescript
// ❌ Wrong - using seconds
const candles = await hyperliquid_get_candles({
  startTime: 1700000000,  // Wrong! Seconds
  ...
});

// ✅ Correct - use milliseconds
const candles = await hyperliquid_get_candles({
  startTime: 1700000000000,  // Milliseconds
  ...
});
```

### 5. Not Setting Leverage First
```typescript
// ❌ Wrong - trading without setting leverage
const order = await hyperliquid_place_order({ ... });

// ✅ Correct - set leverage first
await hyperliquid_update_leverage({
  coin: 'BTC',
  leverage: 10,
  isCross: true
});
const order = await hyperliquid_place_order({ ... });
```

## Signature Implementation

For trading operations, you need to implement EIP-712 signing:

```typescript
import { ethers } from 'ethers';

async function signAction(
  wallet: ethers.Wallet,
  action: object,
  nonce: number
): Promise<{ r: string; s: string; v: number }> {
  const domain = {
    name: 'HyperliquidSignTransaction',
    version: '1',
    chainId: 42161,
    verifyingContract: '0x0000000000000000000000000000000000000000',
  };

  const types = {
    HyperliquidTransaction: [
      { name: 'action', type: 'string' },
      { name: 'nonce', type: 'uint64' },
      { name: 'vaultAddress', type: 'address' },
    ],
  };

  const value = {
    action: JSON.stringify(action),
    nonce,
    vaultAddress: ethers.constants.AddressZero,
  };

  const signature = await wallet._signTypedData(domain, types, value);
  const { r, s, v } = ethers.utils.splitSignature(signature);
  return { r, s, v };
}
```

## Getting Help

1. Check [API Docs](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api)
2. Use [Testnet](https://app.hyperliquid-testnet.xyz) for testing
3. Use [Python SDK](https://github.com/hyperliquid-dex/hyperliquid-python-sdk) for trading
