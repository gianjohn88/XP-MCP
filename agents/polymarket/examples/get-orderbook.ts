/**
 * Polymarket: Get Orderbook
 * 
 * This example shows how to fetch orderbook data from Polymarket's CLOB API.
 * No authentication required for reading orderbook data.
 */

interface PriceLevel {
  price: string;
  size: string;
}

interface Orderbook {
  market: string;
  asset_id: string;
  bids: PriceLevel[];
  asks: PriceLevel[];
  timestamp: string;
  hash: string;
}

interface MidpointPrice {
  mid: string;
  price: string;
}

const CLOB_API = "https://clob.polymarket.com";

/**
 * Fetch orderbook for a specific token
 * 
 * @param tokenId - The asset/token ID (YES or NO token for a market)
 */
async function getOrderbook(tokenId: string): Promise<Orderbook> {
  const response = await fetch(`${CLOB_API}/book?token_id=${tokenId}`);
  
  if (!response.ok) {
    throw new Error(`CLOB API error: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Fetch current midpoint price for a token
 */
async function getMidpointPrice(tokenId: string): Promise<MidpointPrice> {
  const response = await fetch(`${CLOB_API}/midpoint?token_id=${tokenId}`);
  
  if (!response.ok) {
    throw new Error(`Price fetch failed: ${response.status}`);
  }
  
  return response.json();
}

/**
 * Fetch price for a specific side and size
 */
async function getPrice(tokenId: string, side: "BUY" | "SELL", size: number): Promise<{ price: string }> {
  const params = new URLSearchParams({
    token_id: tokenId,
    side: side,
    size: String(size),
  });
  
  const response = await fetch(`${CLOB_API}/price?${params}`);
  
  if (!response.ok) {
    throw new Error(`Price fetch failed: ${response.status}`);
  }
  
  return response.json();
}

/**
 * Calculate spread from orderbook
 */
function calculateSpread(orderbook: Orderbook): {
  bestBid: number | null;
  bestAsk: number | null;
  spread: number | null;
  spreadPercent: number | null;
} {
  const bestBid = orderbook.bids.length > 0 
    ? parseFloat(orderbook.bids[0].price) 
    : null;
  const bestAsk = orderbook.asks.length > 0 
    ? parseFloat(orderbook.asks[0].price) 
    : null;
  
  if (bestBid === null || bestAsk === null) {
    return { bestBid, bestAsk, spread: null, spreadPercent: null };
  }
  
  const spread = bestAsk - bestBid;
  const midpoint = (bestBid + bestAsk) / 2;
  const spreadPercent = (spread / midpoint) * 100;
  
  return { bestBid, bestAsk, spread, spreadPercent };
}

/**
 * Calculate total liquidity at each price level
 */
function analyzeLiquidity(orderbook: Orderbook): {
  totalBidLiquidity: number;
  totalAskLiquidity: number;
  bidDepth: { price: number; cumulative: number }[];
  askDepth: { price: number; cumulative: number }[];
} {
  let totalBidLiquidity = 0;
  let totalAskLiquidity = 0;
  
  const bidDepth: { price: number; cumulative: number }[] = [];
  const askDepth: { price: number; cumulative: number }[] = [];
  
  for (const level of orderbook.bids) {
    const size = parseFloat(level.size);
    totalBidLiquidity += size;
    bidDepth.push({
      price: parseFloat(level.price),
      cumulative: totalBidLiquidity,
    });
  }
  
  for (const level of orderbook.asks) {
    const size = parseFloat(level.size);
    totalAskLiquidity += size;
    askDepth.push({
      price: parseFloat(level.price),
      cumulative: totalAskLiquidity,
    });
  }
  
  return { totalBidLiquidity, totalAskLiquidity, bidDepth, askDepth };
}

// ============ Usage Examples ============

async function main() {
  // Example token ID (you'd get this from market data)
  // This is a placeholder - replace with actual token ID from a market
  const TOKEN_ID = "71321045679252212594626385532706912750332728571942532289631379312455583992563";
  
  console.log("=== Polymarket Orderbook Analysis ===\n");

  try {
    // 1. Fetch orderbook
    console.log("1. Fetching orderbook...");
    const orderbook = await getOrderbook(TOKEN_ID);
    
    console.log(`\n📖 Orderbook for token: ${orderbook.asset_id.slice(0, 20)}...`);
    console.log(`   Timestamp: ${orderbook.timestamp}`);
    
    // 2. Display top of book
    console.log("\n2. Top of Book:");
    console.log("   BIDS (Buy Orders):");
    for (const bid of orderbook.bids.slice(0, 5)) {
      const price = (parseFloat(bid.price) * 100).toFixed(1);
      console.log(`     ${price}¢ - ${parseFloat(bid.size).toFixed(2)} shares`);
    }
    
    console.log("   ASKS (Sell Orders):");
    for (const ask of orderbook.asks.slice(0, 5)) {
      const price = (parseFloat(ask.price) * 100).toFixed(1);
      console.log(`     ${price}¢ - ${parseFloat(ask.size).toFixed(2)} shares`);
    }
    
    // 3. Calculate spread
    console.log("\n3. Spread Analysis:");
    const spread = calculateSpread(orderbook);
    if (spread.bestBid !== null && spread.bestAsk !== null) {
      console.log(`   Best Bid: ${(spread.bestBid * 100).toFixed(2)}¢`);
      console.log(`   Best Ask: ${(spread.bestAsk * 100).toFixed(2)}¢`);
      console.log(`   Spread: ${(spread.spread! * 100).toFixed(2)}¢ (${spread.spreadPercent!.toFixed(2)}%)`);
    } else {
      console.log("   Insufficient liquidity to calculate spread");
    }
    
    // 4. Liquidity analysis
    console.log("\n4. Liquidity Analysis:");
    const liquidity = analyzeLiquidity(orderbook);
    console.log(`   Total Bid Liquidity: ${liquidity.totalBidLiquidity.toFixed(2)} shares`);
    console.log(`   Total Ask Liquidity: ${liquidity.totalAskLiquidity.toFixed(2)} shares`);
    
    // 5. Get execution price for a specific size
    console.log("\n5. Execution Price for 100 shares:");
    const buyPrice = await getPrice(TOKEN_ID, "BUY", 100);
    const sellPrice = await getPrice(TOKEN_ID, "SELL", 100);
    console.log(`   Buy 100 shares: ${(parseFloat(buyPrice.price) * 100).toFixed(2)}¢ each`);
    console.log(`   Sell 100 shares: ${(parseFloat(sellPrice.price) * 100).toFixed(2)}¢ each`);
    
  } catch (error) {
    if (error instanceof Error) {
      console.error(`\n❌ Error: ${error.message}`);
      console.log("\nNote: Make sure to use a valid token_id from an active market.");
      console.log("You can get token IDs from the Gamma API market data.");
    }
  }
}

main().catch(console.error);
