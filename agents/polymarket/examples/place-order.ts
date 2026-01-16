/**
 * Polymarket: Place Orders
 * 
 * This example shows how to place orders using Polymarket's CLOB Client.
 * REQUIRES authentication - you need API credentials.
 * 
 * Prerequisites:
 * - npm install @polymarket/clob-client ethers
 * - API credentials from https://polymarket.com/settings/api
 */

import { ethers } from "ethers";
import { ClobClient, Side, OrderType } from "@polymarket/clob-client";

// ============ Configuration ============

interface PolymarketConfig {
  host: string;
  chainId: number;
  key: string;
  secret: string;
  passphrase: string;
  privateKey: string;
}

function loadConfig(): PolymarketConfig {
  const required = [
    "POLYMARKET_API_KEY",
    "POLYMARKET_API_SECRET", 
    "POLYMARKET_API_PASSPHRASE",
    "PRIVATE_KEY",
  ];
  
  for (const key of required) {
    if (!process.env[key]) {
      throw new Error(`Missing required env var: ${key}`);
    }
  }
  
  return {
    host: process.env.POLYMARKET_HOST || "https://clob.polymarket.com",
    chainId: 137, // Polygon mainnet
    key: process.env.POLYMARKET_API_KEY!,
    secret: process.env.POLYMARKET_API_SECRET!,
    passphrase: process.env.POLYMARKET_API_PASSPHRASE!,
    privateKey: process.env.PRIVATE_KEY!,
  };
}

// ============ Client Setup ============

async function createClient(config: PolymarketConfig): Promise<ClobClient> {
  // Create wallet from private key
  const wallet = new ethers.Wallet(config.privateKey);
  
  // Create CLOB client
  const client = new ClobClient(
    config.host,
    config.chainId,
    wallet,
    {
      key: config.key,
      secret: config.secret,
      passphrase: config.passphrase,
    }
  );
  
  return client;
}

// ============ Order Functions ============

/**
 * Place a limit buy order
 * 
 * @param client - Authenticated CLOB client
 * @param tokenId - The YES or NO token ID
 * @param price - Price per share (0.01 to 0.99)
 * @param size - Number of shares to buy
 */
async function placeLimitBuy(
  client: ClobClient,
  tokenId: string,
  price: number,
  size: number
): Promise<string> {
  // Validate inputs
  if (price <= 0 || price >= 1) {
    throw new Error("Price must be between 0.01 and 0.99");
  }
  if (size <= 0) {
    throw new Error("Size must be positive");
  }
  
  console.log(`Creating limit buy order...`);
  console.log(`  Token: ${tokenId.slice(0, 20)}...`);
  console.log(`  Price: ${(price * 100).toFixed(1)}¢`);
  console.log(`  Size: ${size} shares`);
  console.log(`  Total cost: $${(price * size).toFixed(2)}`);
  
  // Create the order
  const order = await client.createOrder({
    tokenID: tokenId,
    price: price,
    side: Side.BUY,
    size: size,
  });
  
  // Submit the order (GTC = Good Till Cancelled)
  const response = await client.postOrder(order, OrderType.GTC);
  
  console.log(`\n✅ Order placed successfully!`);
  console.log(`  Order ID: ${response.orderID}`);
  
  return response.orderID;
}

/**
 * Place a limit sell order
 */
async function placeLimitSell(
  client: ClobClient,
  tokenId: string,
  price: number,
  size: number
): Promise<string> {
  if (price <= 0 || price >= 1) {
    throw new Error("Price must be between 0.01 and 0.99");
  }
  if (size <= 0) {
    throw new Error("Size must be positive");
  }
  
  console.log(`Creating limit sell order...`);
  console.log(`  Price: ${(price * 100).toFixed(1)}¢`);
  console.log(`  Size: ${size} shares`);
  
  const order = await client.createOrder({
    tokenID: tokenId,
    price: price,
    side: Side.SELL,
    size: size,
  });
  
  const response = await client.postOrder(order, OrderType.GTC);
  
  console.log(`\n✅ Sell order placed!`);
  console.log(`  Order ID: ${response.orderID}`);
  
  return response.orderID;
}

/**
 * Place a market order (fills immediately at best available price)
 */
async function placeMarketBuy(
  client: ClobClient,
  tokenId: string,
  size: number
): Promise<string> {
  console.log(`Creating market buy order for ${size} shares...`);
  
  // For market orders, use a price of 1.0 (will fill at best ask)
  const order = await client.createOrder({
    tokenID: tokenId,
    price: 1.0,
    side: Side.BUY,
    size: size,
  });
  
  // FOK = Fill or Kill (immediate execution or cancel)
  const response = await client.postOrder(order, OrderType.FOK);
  
  console.log(`\n✅ Market order executed!`);
  return response.orderID;
}

// ============ Order Management ============

/**
 * Cancel a specific order
 */
async function cancelOrder(client: ClobClient, orderId: string): Promise<void> {
  console.log(`Canceling order: ${orderId}`);
  await client.cancelOrder(orderId);
  console.log(`✅ Order canceled`);
}

/**
 * Cancel all open orders
 */
async function cancelAllOrders(client: ClobClient): Promise<void> {
  console.log(`Canceling all open orders...`);
  await client.cancelAll();
  console.log(`✅ All orders canceled`);
}

/**
 * Get all open orders
 */
async function getOpenOrders(client: ClobClient): Promise<void> {
  const orders = await client.getOrders();
  
  console.log(`\n📋 Open Orders (${orders.length}):`);
  
  for (const order of orders) {
    console.log(`\n  Order: ${order.id}`);
    console.log(`    Side: ${order.side}`);
    console.log(`    Price: ${(parseFloat(order.price) * 100).toFixed(1)}¢`);
    console.log(`    Size: ${order.original_size} (${order.size_matched} filled)`);
    console.log(`    Status: ${order.status}`);
  }
}

/**
 * Get trade history
 */
async function getTradeHistory(client: ClobClient): Promise<void> {
  const trades = await client.getTrades();
  
  console.log(`\n📈 Recent Trades (${trades.length}):`);
  
  for (const trade of trades.slice(0, 10)) {
    console.log(`\n  Trade: ${trade.id}`);
    console.log(`    Side: ${trade.side}`);
    console.log(`    Price: ${(parseFloat(trade.price) * 100).toFixed(1)}¢`);
    console.log(`    Size: ${trade.size}`);
    console.log(`    Time: ${trade.match_time}`);
  }
}

// ============ Usage Example ============

async function main() {
  console.log("=== Polymarket Order Placement ===\n");
  
  try {
    // Load configuration
    const config = loadConfig();
    console.log("✅ Configuration loaded");
    
    // Create authenticated client
    const client = await createClient(config);
    console.log("✅ Client created\n");
    
    // Example token ID (replace with actual token from market data)
    const TOKEN_ID = "71321045679252212594626385532706912750332728571942532289631379312455583992563";
    
    // Example: Place a limit buy order
    // Buy 10 shares at 45 cents
    const orderId = await placeLimitBuy(client, TOKEN_ID, 0.45, 10);
    
    // Check open orders
    await getOpenOrders(client);
    
    // Cancel the order we just placed
    await cancelOrder(client, orderId);
    
    // View trade history
    await getTradeHistory(client);
    
  } catch (error) {
    if (error instanceof Error) {
      console.error(`\n❌ Error: ${error.message}`);
      
      // Provide helpful error messages
      if (error.message.includes("Missing required env var")) {
        console.log("\nMake sure to set these environment variables:");
        console.log("  POLYMARKET_API_KEY");
        console.log("  POLYMARKET_API_SECRET");
        console.log("  POLYMARKET_API_PASSPHRASE");
        console.log("  PRIVATE_KEY");
      }
    }
  }
}

// Only run if called directly
if (require.main === module) {
  main().catch(console.error);
}

// Export for use as module
export {
  createClient,
  placeLimitBuy,
  placeLimitSell,
  placeMarketBuy,
  cancelOrder,
  cancelAllOrders,
  getOpenOrders,
  getTradeHistory,
};
