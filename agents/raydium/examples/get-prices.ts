/**
 * Example: Get token prices from Raydium
 */

const API_URL = 'https://api-v3.raydium.io';

const TOKENS = {
  SOL: 'So11111111111111111111111111111111111111112',
  USDC: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
  USDT: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB',
  RAY: '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R',
  BONK: 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263',
  JUP: 'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',
  WIF: 'EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm',
};

interface PriceResponse {
  success: boolean;
  data: Record<string, string>;
}

async function getTokenPrices(mints: string[]): Promise<PriceResponse> {
  const url = new URL(`${API_URL}/mint/price`);
  url.searchParams.append('mints', mints.join(','));

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Get prices failed: ${response.status}`);
  }
  return response.json();
}

function formatPrice(price: string): string {
  const num = parseFloat(price);
  if (num < 0.0001) {
    return num.toExponential(4);
  } else if (num < 1) {
    return num.toFixed(6);
  } else if (num < 100) {
    return num.toFixed(4);
  } else {
    return num.toFixed(2);
  }
}

async function main() {
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('🌟 Raydium Token Prices');
  console.log('═══════════════════════════════════════════════════════════\n');

  const mints = Object.values(TOKENS);
  const prices = await getTokenPrices(mints);

  if (!prices.success) {
    console.error('Failed to get prices');
    process.exit(1);
  }

  console.log('───────────────────────────────────────────────────────────');
  console.log(' Token    | Price (USD)');
  console.log('───────────────────────────────────────────────────────────');

  for (const [symbol, mint] of Object.entries(TOKENS)) {
    const price = prices.data[mint];
    if (price) {
      console.log(` ${symbol.padEnd(8)} | $${formatPrice(price)}`);
    } else {
      console.log(` ${symbol.padEnd(8)} | Not available`);
    }
  }

  console.log('───────────────────────────────────────────────────────────\n');
}

main().catch(console.error);
