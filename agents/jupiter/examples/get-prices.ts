/**
 * Example: Get token prices from Jupiter
 */

const API_KEY = process.env.JUPITER_API_KEY;

// Common tokens
const TOKENS = {
  SOL: 'So11111111111111111111111111111111111111112',
  USDC: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
  USDT: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB',
  BONK: 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263',
  JUP: 'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',
  WIF: 'EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm',
  RAY: '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R',
  ORCA: 'orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE',
};

interface PriceData {
  id: string;
  type: string;
  price: string;
  extraInfo?: {
    confidenceLevel: string;
  };
}

interface PriceResponse {
  data: Record<string, PriceData>;
  timeTaken: number;
}

async function getPrices(mints: string[]): Promise<PriceResponse> {
  const url = new URL('https://api.jup.ag/price/v2');
  url.searchParams.append('ids', mints.join(','));

  const headers: Record<string, string> = {};
  if (API_KEY) {
    headers['x-api-key'] = API_KEY;
  }

  const response = await fetch(url.toString(), { headers });
  
  if (!response.ok) {
    throw new Error(`Price API failed: ${response.status}`);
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
  console.log('🪐 Jupiter Token Prices');
  console.log('═══════════════════════════════════════════════════════════\n');

  const mints = Object.values(TOKENS);
  const prices = await getPrices(mints);

  console.log(`Fetched in ${prices.timeTaken}ms\n`);
  console.log('───────────────────────────────────────────────────────────');
  console.log(' Token    | Price (USD)      | Confidence');
  console.log('───────────────────────────────────────────────────────────');

  for (const [symbol, mint] of Object.entries(TOKENS)) {
    const data = prices.data[mint];
    if (data) {
      const price = formatPrice(data.price);
      const confidence = data.extraInfo?.confidenceLevel || 'N/A';
      console.log(` ${symbol.padEnd(8)} | $${price.padEnd(15)} | ${confidence}`);
    } else {
      console.log(` ${symbol.padEnd(8)} | Not available    |`);
    }
  }

  console.log('───────────────────────────────────────────────────────────\n');
}

main().catch(console.error);
