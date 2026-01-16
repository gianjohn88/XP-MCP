# Vanish API Errors

Common errors and their solutions.

## Authentication Errors

### 401 - Unauthorized
```json
{
  "error": "Unauthorized"
}
```

**Cause:** Missing or invalid API key.

**Solution:**
1. Get API key from https://vanish.trade
2. Add header: `x-api-key: YOUR_KEY`
3. Set environment variable: `VANISH_API_KEY=your_key`

### 403 - Forbidden
```json
{
  "error": "Invalid signature"
}
```

**Cause:** Request signature verification failed.

**Solution:**
1. Ensure correct user key is signing
2. Verify timestamp is current
3. Check signature format

## Deposit Errors

### Deposit Address Expired
```json
{
  "error": "Deposit address expired"
}
```

**Cause:** Deposit address has expired.

**Solution:**
1. Request new deposit address
2. Deposit addresses have limited validity
3. Complete deposit before expiry

### Deposit Not Found
```json
{
  "error": "Deposit not found"
}
```

**Cause:** Trying to commit non-existent deposit.

**Solution:**
1. Verify deposit was sent to correct address
2. Wait for on-chain confirmation
3. Check transaction status

## Trading Errors

### One-Time Wallet Expired
```json
{
  "error": "One-time wallet expired"
}
```

**Cause:** One-time wallet has expired.

**Solution:**
1. Request new one-time wallet
2. Use immediately after obtaining
3. Don't cache one-time wallets

### Invalid Swap Transaction
```json
{
  "error": "Invalid swap transaction"
}
```

**Cause:** Swap transaction is malformed or invalid.

**Solution:**
1. Verify transaction is properly serialized
2. Check transaction uses one-time wallet
3. Ensure transaction is base64 encoded

### Insufficient Shielded Balance
```json
{
  "error": "Insufficient balance"
}
```

**Cause:** Not enough shielded balance for trade.

**Solution:**
1. Check shielded balances
2. Deposit more funds
3. Verify correct token

### Trade Failed
```json
{
  "error": "Trade execution failed"
}
```

**Cause:** On-chain execution failed.

**Solution:**
1. Check transaction status
2. Verify slippage settings
3. Retry with fresh quote

## Withdrawal Errors

### Withdrawal Failed
```json
{
  "error": "Withdrawal failed"
}
```

**Cause:** Withdrawal transaction failed.

**Solution:**
1. Check destination address is valid
2. Verify sufficient balance
3. Include extra SOL for ATA if needed

### Invalid Destination
```json
{
  "error": "Invalid destination address"
}
```

**Cause:** Destination address is invalid.

**Solution:**
1. Verify address is valid Solana address
2. Check address format (base58)

## Common Mistakes

### 1. Forgetting to Commit
```typescript
// ❌ Wrong - no commit
const trade = await vanish_create_trade({ ... });
// Trade not finalized!

// ✅ Correct - always commit
const trade = await vanish_create_trade({ ... });
// ... wait for execution ...
await vanish_commit_trade({ user, timestamp, signature });
```

### 2. Reusing One-Time Wallets
```typescript
// ❌ Wrong - reusing wallet
const otw = await vanish_get_one_time_wallet();
await vanish_create_trade({ oneTimeWallet: otw.publicKey, ... });
await vanish_create_trade({ oneTimeWallet: otw.publicKey, ... }); // Fails!

// ✅ Correct - fresh wallet each time
const otw1 = await vanish_get_one_time_wallet();
await vanish_create_trade({ oneTimeWallet: otw1.publicKey, ... });

const otw2 = await vanish_get_one_time_wallet();
await vanish_create_trade({ oneTimeWallet: otw2.publicKey, ... });
```

### 3. Missing Signature
```typescript
// ❌ Wrong - no signature
const trade = await vanish_create_trade({
  user: 'user_id',
  // ... other params ...
  // signature missing!
});

// ✅ Correct - include signature
const trade = await vanish_create_trade({
  user: 'user_id',
  // ... other params ...
  timestamp: Date.now(),
  signature: await signMessage(message, userKey)
});
```

### 4. Stale Timestamp
```typescript
// ❌ Wrong - old timestamp
const trade = await vanish_create_trade({
  timestamp: oldTimestamp,  // Too old!
  ...
});

// ✅ Correct - current timestamp
const trade = await vanish_create_trade({
  timestamp: Date.now(),
  ...
});
```

### 5. Not Checking Balances
```typescript
// ❌ Wrong - not checking balance
await vanish_create_trade({
  amount: '1000000000000',  // May not have this much!
  ...
});

// ✅ Correct - check balance first
const balances = await vanish_get_balances();
const available = balances.balances.find(b => b.tokenAddress === sourceToken);
if (BigInt(available.amount) < BigInt(amount)) {
  throw new Error('Insufficient shielded balance');
}
```

## Getting Help

1. Check [API Docs](https://core.vanish.trade/start/introduction)
2. Check [Integration Guide](https://core.vanish.trade/guide/integration)
3. Contact Vanish support
