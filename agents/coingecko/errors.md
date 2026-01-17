# CoinGecko API Errors

Common errors and their solutions.

## Rate Limit Errors

### 429 - Too Many Requests
```json
{
  "error": "You've exceeded the Rate Limit. Please visit https://www.coingecko.com/en/api/pricing to subscribe to our API plans for higher rate limits."
}
```

**Cause:** Rate limit exceeded.

**Solution:**
1. Reduce request frequency
2. Implement exponential backoff
3. Upgrade to paid plan for higher limits
4. Cache responses appropriately

## Request Errors

### 404 - Not Found
```json
{
  "error": "coin not found"
}
```

**Cause:** Invalid coin ID.

**Solution:**
1. Use `coingecko_get_coins_list` to get valid IDs
2. Use coin ID (e.g., "bitcoin"), not symbol (e.g., "BTC")
3. Check spelling

### 400 - Bad Request
```json
{
  "error": "invalid vs_currency"
}
```

**Cause:** Invalid parameter value.

**Solution:**
1. Use `coingecko_get_supported_vs_currencies` for valid currencies
2. Check parameter format
3. Verify required parameters

## Common Mistakes

### 1. Using Symbol Instead of ID
```typescript
// ❌ Wrong - using symbol
const data = await coingecko_get_coin({
  id: 'BTC'  // Wrong! This is a symbol
});

// ✅ Correct - use coin ID
const data = await coingecko_get_coin({
  id: 'bitcoin'  // Correct ID
});
```

### 2. Wrong Date Format
```typescript
// ❌ Wrong - ISO format
const data = await coingecko_get_coin_history({
  id: 'bitcoin',
  date: '2024-01-15'  // Wrong format!
});

// ✅ Correct - dd-mm-yyyy format
const data = await coingecko_get_coin_history({
  id: 'bitcoin',
  date: '15-01-2024'  // Correct format
});
```

### 3. Exceeding Per Page Limit
```typescript
// ❌ Wrong - exceeding limit
const data = await coingecko_get_coins_markets({
  vs_currency: 'usd',
  per_page: 500  // Max is 250!
});

// ✅ Correct - respect limits
const data = await coingecko_get_coins_markets({
  vs_currency: 'usd',
  per_page: 250
});
```

### 4. Not Handling Rate Limits
```typescript
// ❌ Wrong - no rate limit handling
for (const coin of coins) {
  await coingecko_get_coin({ id: coin.id });
}

// ✅ Correct - add delays
for (const coin of coins) {
  await coingecko_get_coin({ id: coin.id });
  await new Promise(r => setTimeout(r, 1500)); // Wait 1.5s
}
```

### 5. Wrong Platform ID for Token Price
```typescript
// ❌ Wrong - invalid platform
const data = await coingecko_get_token_price({
  platform: 'eth',  // Wrong!
  contract_addresses: '0x...',
  vs_currencies: 'usd'
});

// ✅ Correct - use full platform ID
const data = await coingecko_get_token_price({
  platform: 'ethereum',  // Correct
  contract_addresses: '0x...',
  vs_currencies: 'usd'
});
```

## Platform IDs

| Platform | ID |
|----------|-----|
| Ethereum | `ethereum` |
| Solana | `solana` |
| BSC | `binance-smart-chain` |
| Polygon | `polygon-pos` |
| Arbitrum | `arbitrum-one` |
| Avalanche | `avalanche` |
| Base | `base` |

## Finding Coin IDs

Use the coins list endpoint to find correct IDs:

```typescript
const coins = await coingecko_get_coins_list();
const bitcoin = coins.find(c => c.symbol === 'btc');
console.log(bitcoin.id); // 'bitcoin'
```

## Getting Help

1. Check [API Docs](https://docs.coingecko.com/)
2. Check [API Status](https://status.coingecko.com/)
3. Use [Coin List](https://api.coingecko.com/api/v3/coins/list) for valid IDs
