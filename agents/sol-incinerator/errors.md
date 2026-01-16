# Sol Incinerator API Errors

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
1. Get API key from Sol Incinerator
2. Add header: `x-api-key: YOUR_KEY`
3. Set environment variable: `INCINERATOR_API_KEY=your_key`

Note: Status endpoint (`GET /`) doesn't require authentication.

## Burn Errors

### Asset Not Found
```json
{
  "error": "Asset not found"
}
```

**Cause:** Invalid asset ID or asset doesn't exist.

**Solution:**
1. Verify asset ID is correct
2. Check if asset is in user's wallet
3. Verify asset type is supported

### Unsupported Asset Type
```json
{
  "error": "Unsupported asset type"
}
```

**Cause:** Trying to burn unsupported asset type.

**Solution:**
1. cNFTs (compressed NFTs) are not supported
2. OCP (Magiceden Open Creator Protocol) not supported
3. Use supported types: SPL, Token-2022, NFT, pNFT, Edition

### Insufficient Balance
```json
{
  "error": "Insufficient balance"
}
```

**Cause:** User doesn't own enough of the asset.

**Solution:**
1. Check user's token balance
2. Verify amount parameter
3. Ensure user owns the NFT

### Account Not Empty
```json
{
  "error": "Account not empty"
}
```

**Cause:** Trying to close account with balance.

**Solution:**
1. Burn tokens first, then close
2. Or use burn with `closeAccount: true`

## Close Errors

### Account Not Found
```json
{
  "error": "Token account not found"
}
```

**Cause:** Invalid token account address.

**Solution:**
1. Verify token account address
2. Check if account exists
3. Account may already be closed

### Account Has Balance
```json
{
  "error": "Cannot close account with balance"
}
```

**Cause:** Token account has non-zero balance.

**Solution:**
1. Transfer or burn tokens first
2. Only empty accounts can be closed

## Batch Errors

### No Empty Accounts
```json
{
  "error": "No empty accounts found"
}
```

**Cause:** Wallet has no empty token accounts.

**Solution:**
1. This is actually good - wallet is clean
2. No action needed

### Too Many Accounts
```json
{
  "error": "Too many accounts to process"
}
```

**Cause:** Wallet has too many empty accounts for single batch.

**Solution:**
1. Will be split into multiple transactions
2. Check `transactionCount` in response

## Common Mistakes

### 1. Not Previewing First
```typescript
// ❌ Wrong - burning without preview
const burn = await incinerator_burn({
  userPublicKey: wallet,
  assetId: asset
});

// ✅ Correct - always preview first
const preview = await incinerator_burn_preview({
  userPublicKey: wallet,
  assetId: asset
});

console.log(`Will reclaim: ${preview.netReclaim / 1e9} SOL`);
console.log(`Asset type: ${preview.assetType}`);

// Confirm before burning
const burn = await incinerator_burn({
  userPublicKey: wallet,
  assetId: asset
});
```

### 2. Burning Valuable Assets
```typescript
// ❌ DANGEROUS - not checking value
const burn = await incinerator_burn({
  assetId: unknownAsset,
  ...
});

// ✅ Safe - check value first
const preview = await incinerator_burn_preview({
  assetId: unknownAsset,
  ...
});

// Check if it's valuable before burning!
// - Check token price on DEX
// - Check NFT floor price
// - Verify it's actually worthless
```

### 3. Forgetting closeAccount
```typescript
// ❌ Suboptimal - not closing account
const burn = await incinerator_burn({
  assetId: token,
  closeAccount: false  // Account remains, rent not reclaimed
});

// ✅ Better - close account to reclaim rent
const burn = await incinerator_burn({
  assetId: token,
  closeAccount: true  // Reclaim rent
});
```

### 4. Wrong Amount Format
```typescript
// ❌ Wrong - using decimal
const burn = await incinerator_burn({
  amount: '1.5',  // Wrong!
  ...
});

// ✅ Correct - use smallest unit
const burn = await incinerator_burn({
  amount: '1500000000',  // 1.5 tokens (9 decimals)
  ...
});
```

### 5. Not Handling Multiple Transactions
```typescript
// ❌ Wrong - assuming single transaction
const batch = await incinerator_batch_close_all({ userPublicKey: wallet });
await signAndSend(batch.transaction);  // May not exist!

// ✅ Correct - handle multiple transactions
const batch = await incinerator_batch_close_all({ userPublicKey: wallet });
for (const tx of batch.transactions) {
  await signAndSend(tx);
}
```

## Safety Reminders

### ⚠️ Burning is IRREVERSIBLE

Once burned, tokens and NFTs **cannot be recovered**. Always:

1. **Preview first** - See what you're burning
2. **Check value** - Verify asset is worthless
3. **Double-check** - Confirm asset ID
4. **Understand** - Know what you're doing

### Before Burning, Ask:
- Is this token/NFT actually worthless?
- Have I checked the price?
- Am I burning the right asset?
- Do I really want to do this?

## Getting Help

1. Check [API Docs](https://docs.sol-incinerator.com/api)
2. Check [Tool Guide](https://docs.sol-incinerator.com/tool-guide)
3. Contact Sol Incinerator support
