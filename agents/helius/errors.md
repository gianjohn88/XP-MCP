# Helius API Errors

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
1. Get API key from https://dashboard.helius.dev
2. Add to URL: `?api-key=YOUR_KEY`
3. Check key hasn't expired or been revoked

## Rate Limit Errors

### 429 - Too Many Requests
```json
{
  "error": "Rate limit exceeded"
}
```

**Cause:** Exceeded rate limit for your plan.

**Rate Limits by Plan:**
| Plan | RPC Credits/sec | API Calls/sec |
|------|-----------------|---------------|
| Free | 10 | 10 |
| Developer | 50 | 50 |
| Business | 200 | 200 |
| Professional | 500 | 500 |

**Solution:**
1. Implement exponential backoff
2. Check `X-RateLimit-Remaining` header
3. Upgrade plan if needed
4. Use batch methods to reduce calls

```typescript
// Exponential backoff
async function withRetry(fn, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (error.status === 429 && i < maxRetries - 1) {
        const delay = Math.pow(2, i) * 1000;
        await new Promise(r => setTimeout(r, delay));
        continue;
      }
      throw error;
    }
  }
}
```

## RPC Errors

### -32600 - Invalid Request
```json
{
  "jsonrpc": "2.0",
  "error": {
    "code": -32600,
    "message": "Invalid Request"
  }
}
```

**Cause:** Malformed JSON-RPC request.

**Solution:**
1. Check JSON syntax
2. Verify method name is correct
3. Ensure params are in correct format

### -32601 - Method Not Found
```json
{
  "jsonrpc": "2.0",
  "error": {
    "code": -32601,
    "message": "Method not found"
  }
}
```

**Cause:** Unknown RPC method.

**Solution:**
1. Check method name spelling
2. Verify method is available on your plan
3. Use correct endpoint (DAS vs standard RPC)

### -32602 - Invalid Params
```json
{
  "jsonrpc": "2.0",
  "error": {
    "code": -32602,
    "message": "Invalid params"
  }
}
```

**Cause:** Invalid parameters for method.

**Solution:**
1. Check parameter types match schema
2. Verify required parameters are provided
3. Validate addresses are correct format

## DAS API Errors

### Asset Not Found
```json
{
  "jsonrpc": "2.0",
  "result": null
}
```

**Cause:** Asset doesn't exist or has been burnt.

**Solution:**
1. Verify asset ID is correct
2. Check if asset has been burnt
3. Use `searchAssets` with `burnt: true` to find burnt assets

### Invalid Owner Address
```json
{
  "jsonrpc": "2.0",
  "error": {
    "message": "Invalid owner address"
  }
}
```

**Cause:** Malformed Solana address.

**Solution:**
1. Validate address is base58 encoded
2. Check address length (32-44 characters)
3. Verify address exists on-chain

## Enhanced Transactions Errors

### Transaction Not Found
```json
[]
```

**Cause:** Transaction signature not found.

**Solution:**
1. Verify signature is correct
2. Transaction may not be confirmed yet
3. Transaction may be too old (>1 year)

### Invalid Transaction Type
```json
{
  "error": "Invalid transaction type"
}
```

**Cause:** Unknown transaction type filter.

**Solution:**
Use valid types:
- `NFT_SALE`, `NFT_LISTING`, `NFT_BID`
- `SWAP`, `TRANSFER`, `BURN`
- `STAKE_SOL`, `UNSTAKE_SOL`
- `COMPRESSED_NFT_MINT`, `COMPRESSED_NFT_TRANSFER`

## Webhook Errors

### Webhook Not Found
```json
{
  "error": "Webhook not found"
}
```

**Cause:** Invalid webhook ID.

**Solution:**
1. Use `getAllWebhooks` to list valid IDs
2. Check webhook hasn't been deleted

### Invalid Webhook URL
```json
{
  "error": "Invalid webhook URL"
}
```

**Cause:** Webhook URL is not accessible.

**Solution:**
1. Ensure URL is publicly accessible
2. URL must use HTTPS
3. URL must respond to POST requests

### Webhook Limit Exceeded
```json
{
  "error": "Webhook limit exceeded"
}
```

**Cause:** Exceeded webhook limit for plan.

**Limits by Plan:**
| Plan | Webhooks |
|------|----------|
| Free | 2 |
| Developer | 10 |
| Business | 100 |
| Professional | Unlimited |

**Solution:**
1. Delete unused webhooks
2. Upgrade plan

## Common Mistakes

### 1. Using Wrong Endpoint
```typescript
// ❌ Wrong - using standard RPC for DAS
const asset = await fetch('https://api.mainnet-beta.solana.com', {
  body: JSON.stringify({ method: 'getAsset', ... })
});

// ✅ Correct - use Helius RPC
const asset = await fetch('https://mainnet.helius-rpc.com/?api-key=KEY', {
  body: JSON.stringify({ method: 'getAsset', ... })
});
```

### 2. Forgetting Pagination
```typescript
// ❌ Wrong - only gets first page
const assets = await helius_get_assets_by_owner({ ownerAddress });

// ✅ Correct - handle pagination
let page = 1;
let allAssets = [];
while (true) {
  const result = await helius_get_assets_by_owner({ 
    ownerAddress, 
    page, 
    limit: 1000 
  });
  allAssets.push(...result.items);
  if (result.items.length < 1000) break;
  page++;
}
```

### 3. Not Filtering Burnt Assets
```typescript
// ❌ Wrong - includes burnt assets
const nfts = assets.items;

// ✅ Correct - filter out burnt
const nfts = assets.items.filter(a => !a.burnt);
```

### 4. Confusing Asset Types
```typescript
// ❌ Wrong - treating all assets as NFTs
const nfts = assets.items;

// ✅ Correct - filter by interface
const nfts = assets.items.filter(a => 
  a.interface === 'V1_NFT' || 
  a.interface === 'ProgrammableNFT'
);

const tokens = assets.items.filter(a => 
  a.interface === 'FungibleToken' || 
  a.interface === 'FungibleAsset'
);
```

### 5. Missing displayOptions
```typescript
// ❌ Wrong - won't include fungible tokens
const assets = await helius_get_assets_by_owner({ ownerAddress });

// ✅ Correct - include all asset types
const assets = await helius_get_assets_by_owner({ 
  ownerAddress,
  showFungible: true,
  showNativeBalance: true
});
```

## Getting Help

1. Check [API Docs](https://docs.helius.dev)
2. Check [Status Page](https://status.helius.dev)
3. Join [Discord](https://discord.gg/helius)
4. Contact support via dashboard
