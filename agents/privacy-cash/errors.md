# Privacy Cash API Errors

Common errors and their solutions.

## Authentication Errors

### Private Key Required
```json
{
  "error": "Private key required for this operation. Set SOLANA_PRIVATE_KEY environment variable."
}
```

**Cause:** Attempting deposit/withdraw without private key configured.

**Solution:**
1. Set `SOLANA_PRIVATE_KEY` environment variable
2. Use base58-encoded private key
3. Ensure key has SOL for transaction fees

## Balance Errors

### Insufficient Balance
```json
{
  "error": "Insufficient balance",
  "code": "INSUFFICIENT_BALANCE"
}
```

**Cause:** Not enough SOL/tokens in wallet or privacy layer.

**Solution:**
1. Check wallet balance before deposit
2. Check private balance before withdrawal
3. Account for transaction fees

### Amount Too Small
```json
{
  "error": "Amount below minimum threshold",
  "code": "AMOUNT_TOO_SMALL"
}
```

**Cause:** Transaction amount below minimum.

**Minimum Amounts:**
- SOL: 0.01 SOL
- USDC: 1 USDC
- USDT: 1 USDT

**Solution:** Increase transaction amount above minimum.

### Amount Too Large
```json
{
  "error": "Amount exceeds maximum",
  "code": "AMOUNT_TOO_LARGE"
}
```

**Cause:** Transaction amount above maximum.

**Maximum Amounts:**
- SOL: 100 SOL per transaction
- USDC: 100,000 USDC per transaction
- USDT: 100,000 USDT per transaction

**Solution:** Split into multiple smaller transactions.

## Network Errors

### Relayer Offline
```json
{
  "error": "Relayer network unavailable",
  "code": "RELAYER_OFFLINE"
}
```

**Cause:** Privacy Cash relayer network is down.

**Solution:**
1. Check relayer status with `getRelayerStatus()`
2. Wait and retry later
3. Check https://status.privacy.cash

### Transaction Failed
```json
{
  "error": "Transaction failed",
  "code": "TX_FAILED",
  "signature": "..."
}
```

**Cause:** Solana transaction failed on-chain.

**Solution:**
1. Check transaction on Solscan
2. Verify sufficient SOL for fees
3. Retry with higher priority fee

### RPC Error
```json
{
  "error": "RPC Error: ...",
  "code": "RPC_ERROR"
}
```

**Cause:** Solana RPC node error.

**Solution:**
1. Try different RPC endpoint
2. Check Solana network status
3. Retry with exponential backoff

## Validation Errors

### Invalid Address
```json
{
  "error": "Invalid Solana address: ...",
  "code": "INVALID_ADDRESS"
}
```

**Cause:** Malformed wallet or token address.

**Solution:**
1. Verify address is base58 encoded
2. Check address length (32-44 characters)
3. Ensure address exists on-chain

### Unsupported Token
```json
{
  "error": "Unsupported token: ...",
  "code": "UNSUPPORTED_TOKEN"
}
```

**Cause:** Token not supported by Privacy Cash.

**Supported Tokens:**
- USDC: `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`
- USDT: `Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB`

**Solution:** Use `getSupportedTokens()` to check available tokens.

## Privacy Errors

### Commitment Not Found
```json
{
  "error": "Commitment not found",
  "code": "COMMITMENT_NOT_FOUND"
}
```

**Cause:** Deposit commitment doesn't exist or was already used.

**Solution:**
1. Verify deposit was successful
2. Check commitment hash is correct
3. Ensure commitment wasn't already withdrawn

### Invalid Nullifier
```json
{
  "error": "Invalid nullifier",
  "code": "INVALID_NULLIFIER"
}
```

**Cause:** Withdrawal proof is invalid.

**Solution:**
1. Verify nullifier data is correct
2. Ensure commitment exists
3. Check withdrawal hasn't already occurred

### Double Spend Attempt
```json
{
  "error": "Nullifier already used",
  "code": "DOUBLE_SPEND"
}
```

**Cause:** Attempting to withdraw same funds twice.

**Solution:** Each commitment can only be withdrawn once.

## Common Mistakes

### 1. Same Address for Deposit/Withdraw
```typescript
// ❌ Wrong - defeats privacy
await privacyCash.deposit(1.0);
await privacyCash.withdraw(1.0, myWallet); // Same wallet!

// ✅ Correct - use different address
await privacyCash.deposit(1.0);
await privacyCash.withdraw(1.0, differentWallet);
```

### 2. Immediate Withdrawal
```typescript
// ❌ Wrong - timing correlation
await privacyCash.deposit(1.0);
await privacyCash.withdraw(1.0, recipient); // Immediate!

// ✅ Correct - wait for privacy
await privacyCash.deposit(1.0);
// Wait at least 1 hour
await privacyCash.withdraw(1.0, recipient);
```

### 3. Exact Amount Withdrawal
```typescript
// ❌ Wrong - amount correlation
await privacyCash.deposit(5.0);
await privacyCash.withdraw(5.0, recipient); // Exact same!

// ✅ Correct - vary amounts
await privacyCash.deposit(5.0);
await privacyCash.withdraw(2.3, recipient1);
await privacyCash.withdraw(2.7, recipient2);
```

### 4. Not Checking Balance
```typescript
// ❌ Wrong - may fail
await privacyCash.withdraw(10.0, recipient);

// ✅ Correct - check first
const balance = await privacyCash.getPrivateBalance();
if (balance.balance >= 10 * 1e9) {
  await privacyCash.withdraw(10.0, recipient);
}
```

### 5. Ignoring Fees
```typescript
// ❌ Wrong - doesn't account for fees
const balance = await getWalletBalance();
await privacyCash.deposit(balance); // May fail!

// ✅ Correct - reserve for fees
const balance = await getWalletBalance();
const fees = await privacyCash.estimateFees('deposit', balance);
await privacyCash.deposit(balance - fees.totalFee / 1e9);
```

## Error Handling Example

```typescript
try {
  const result = await privacyCash.deposit(1.0);
  console.log('Deposit successful:', result.transactionSignature);
} catch (error) {
  switch (error.code) {
    case 'INSUFFICIENT_BALANCE':
      console.error('Not enough SOL in wallet');
      break;
    case 'AMOUNT_TOO_SMALL':
      console.error('Amount below minimum (0.01 SOL)');
      break;
    case 'RELAYER_OFFLINE':
      console.error('Relayer unavailable, try again later');
      break;
    case 'TX_FAILED':
      console.error('Transaction failed:', error.signature);
      break;
    default:
      console.error('Unknown error:', error.message);
  }
}
```

## Getting Help

1. Check [SDK Documentation](https://github.com/Privacy-Cash/privacy-cash-sdk)
2. Review audit report (Zigtur)
3. Join community Discord
