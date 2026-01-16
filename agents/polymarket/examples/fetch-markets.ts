/**
 * Polymarket: Fetch Open Markets
 * 
 * This example shows how to fetch open prediction markets from Polymarket's Gamma API.
 * No authentication required for read-only market data.
 */

interface Market {
  id: string;
  question: string;
  description: string;
  outcomes: string[];
  outcomePrices: string[];
  volume: string;
  liquidity: string;
  endDate: string;
  status: string;
  conditionId: string;
}

interface GammaResponse {
  data: Market[];
  next_cursor?: string;
}

const GAMMA_API = "https://gamma-api.polymarket.com";

/**
 * Fetch open markets with optional filters
 */
async function fetchOpenMarkets(options: {
  limit?: number;
  cursor?: string;
  category?: string;
} = {}): Promise<GammaResponse> {
  const params = new URLSearchParams({
    status: "open",
    limit: String(options.limit || 10),
  });
  
  if (options.cursor) params.set("cursor", options.cursor);
  if (options.category) params.set("category", options.category);

  const response = await fetch(`${GAMMA_API}/markets?${params}`);
  
  if (!response.ok) {
    throw new Error(`Gamma API error: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Fetch a specific market by ID
 */
async function fetchMarket(marketId: string): Promise<Market> {
  const response = await fetch(`${GAMMA_API}/markets/${marketId}`);
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`Market not found: ${marketId}`);
    }
    throw new Error(`Gamma API error: ${response.status}`);
  }
  
  return response.json();
}

/**
 * Search markets by query string
 */
async function searchMarkets(query: string, limit = 10): Promise<Market[]> {
  const params = new URLSearchParams({
    status: "open",
    limit: String(limit),
    q: query,
  });

  const response = await fetch(`${GAMMA_API}/markets?${params}`);
  
  if (!response.ok) {
    throw new Error(`Search failed: ${response.status}`);
  }
  
  const data: GammaResponse = await response.json();
  return data.data;
}

// ============ Usage Examples ============

async function main() {
  console.log("=== Polymarket Market Discovery ===\n");

  // 1. Fetch first 5 open markets
  console.log("1. Fetching open markets...");
  const { data: markets } = await fetchOpenMarkets({ limit: 5 });
  
  for (const market of markets) {
    const yesPrice = parseFloat(market.outcomePrices[0]) * 100;
    const noPrice = parseFloat(market.outcomePrices[1]) * 100;
    
    console.log(`\n📊 ${market.question}`);
    console.log(`   YES: ${yesPrice.toFixed(1)}¢ | NO: ${noPrice.toFixed(1)}¢`);
    console.log(`   Volume: $${parseFloat(market.volume).toLocaleString()}`);
    console.log(`   ID: ${market.id}`);
  }

  // 2. Search for specific markets
  console.log("\n\n2. Searching for 'election' markets...");
  const electionMarkets = await searchMarkets("election", 3);
  
  for (const market of electionMarkets) {
    console.log(`\n🗳️ ${market.question}`);
    console.log(`   Liquidity: $${parseFloat(market.liquidity).toLocaleString()}`);
  }

  // 3. Fetch specific market details
  if (markets.length > 0) {
    console.log("\n\n3. Fetching detailed market info...");
    const detailed = await fetchMarket(markets[0].id);
    console.log(`\n📋 Full details for: ${detailed.question}`);
    console.log(`   Condition ID: ${detailed.conditionId}`);
    console.log(`   End Date: ${new Date(detailed.endDate).toLocaleDateString()}`);
  }
}

main().catch(console.error);
