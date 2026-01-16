# Meteora DLMM API Errors

Common errors and their solutions.

## Pair Errors

### Pair Not Found
```json
{
  "error": "Pair not found"
}
```

**Cause:** Invalid pair address.

**Solution:**
1. Verify pair address is correct
2. Use `meteora_get_all_pairs` to find valid pairs
3. Check if pair exists on mainnet

### Invalid Pair Address
```json
{
  "error": "Invalid address format"
}
```

**Cause:** Malformed Solana address.

**Solution:**
1. Verify address is valid base58
2. Address should be 32-44 characters

## Position Errors

### Position Not Found
```json
{
  "error": "Position not found"
}
```

**Cause:** Invalid position address or position closed.

**Solution:**
1. Verify position address
2. Position may have been closed
3. Check wallet for active positions

### Position Out of Range
```json
{
  "error": "Position out of range"
}
```

**Cause:** Current price outside position's bin range.

**Solution:**
1. Check current price vs position bounds
2. Consider rebalancing position
3. Position still earns fees when in range

## Analytics Errors

### Invalid Days Parameter
```json
{
  "error": "Invalid days parameter"
}
```

**Cause:** Days parameter out of valid range.

**Solution:**
1. Use reasonable day range (1-365)
2. Default is 7 days

### No Data Available
```json
{
  "error": "No data available for this period"
}
```

**Cause:** Pair is new or no activity in period.

**Solution:**
1. Try shorter time period
2. Pair may be newly created
3. Check if pair has any activity

## Rate Limit Errors

### 429 - Too Many Requests
```json
{
  "error": "Rate limit exceeded"
}
```

**Solution:**
1. Implement exponential backoff
2. Cache responses when possible
3. Reduce request frequency

## Common Mistakes

### 1. Not Checking Pair Liquidity
```typescript
// ❌ Wrong - not checking liquidity
const pair = await meteora_get_pair({ pairAddress });
// Immediately provide liquidity

// ✅ Correct - check liquidity first
const pair = await meteora_get_pair({ pairAddress });
if (parseFloat(pair.liquidity) < 1000) {
  console.warn('Low liquidity pool - higher slippage risk');
}
```

### 2. Ignoring Bin Step
```typescript
// ❌ Wrong - ignoring bin step
const pairs = await meteora_get_all_pairs();
const pair = pairs[0];

// ✅ Correct - consider bin step
const pairs = await meteora_get_all_pairs();
// Lower bin step = more precise pricing but more bins to manage
const stablePairs = pairs.filter(p => p.binStep <= 10);
const volatilePairs = pairs.filter(p => p.binStep > 10);
```

### 3. Not Monitoring Position Range
```typescript
// ❌ Wrong - set and forget
const position = await meteora_get_position({ positionAddress });

// ✅ Correct - monitor range
const position = await meteora_get_position({ positionAddress });
const pair = await meteora_get_pair({ pairAddress: position.pair });

// Check if position is in range
// (would need to convert price to bin ID)
console.log(`Position range: ${position.lowerBinId} - ${position.upperBinId}`);
console.log(`Current price: ${pair.currentPrice}`);
```

### 4. Forgetting Unclaimed Fees
```typescript
// ❌ Wrong - not checking fees
const position = await meteora_get_position({ positionAddress });

// ✅ Correct - check claimable fees
const fees = await meteora_get_position_fees({ positionAddress });
console.log(`Unclaimed fees: X=${fees.feeX}, Y=${fees.feeY}`);

const rewards = await meteora_get_position_rewards({ positionAddress });
console.log(`Unclaimed rewards: ${rewards.rewardOne}`);
```

### 5. Ignoring Dynamic Fees
```typescript
// ❌ Wrong - assuming static fees
const pair = await meteora_get_pair({ pairAddress });
console.log(`Fee: ${pair.baseFeePercentage}%`);

// ✅ Correct - understand fee range
const pair = await meteora_get_pair({ pairAddress });
console.log(`Base fee: ${pair.baseFeePercentage}%`);
console.log(`Max fee: ${pair.maxFeePercentage}%`);
// Actual fee varies based on volatility
```

## Getting Help

1. Check [Meteora Docs](https://docs.meteora.ag)
2. Check [API Reference](https://docs.meteora.ag/api-reference/dlmm/overview)
3. Join [Discord](https://discord.gg/meteora)
