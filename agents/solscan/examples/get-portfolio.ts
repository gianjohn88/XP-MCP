/**
 * Example: Get Wallet Portfolio
 * 
 * Fetches complete portfolio including SOL, tokens, and DeFi positions.
 */

const SOLSCAN_API_KEY = process.env.SOLSCAN_API_KEY;
const BASE_URL = 'https://pro-api.solscan.io/v2.0';

interface Portfolio {
  total_value: number;
  native_balance: {
    balance: number;
    value: number;
    token_price: number;
  };
  tokens: Array<{
    token_address: string;
    token_symbol: string;
    balance: number;
    value: number;
    token_price: number;
  }>;
  positions: Array<{
    pool_id: string;
    program: string;
    position_value: number;
  }>;
}

async function getPortfolio(address: string): Promise<Portfolio> {
  const url = new URL('/account/portfolio', BASE_URL);
  url.searchParams.set('address', address);
  url.searchParams.set('exclude_low_score_tokens', 'true');

  const response = await fetch(url.toString(), {
    headers: {
      'token': SOLSCAN_API_KEY!,
      'Accept': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${await response.text()}`);
  }

  const result = await response.json();
  
  if (!result.success) {
    throw new Error(result.errors?.message || 'API error');
  }

  return result.data;
}

async function main() {
  const wallet = 'YourWalletAddressHere';
  
  try {
    const portfolio = await getPortfolio(wallet);
    
    console.log('=== Portfolio Summary ===');
    console.log(`Total Value: $${portfolio.total_value.toFixed(2)}`);
    console.log();
    
    console.log('=== SOL Balance ===');
    console.log(`Balance: ${portfolio.native_balance.balance.toFixed(4)} SOL`);
    console.log(`Value: $${portfolio.native_balance.value.toFixed(2)}`);
    console.log(`Price: $${portfolio.native_balance.token_price.toFixed(2)}`);
    console.log();
    
    console.log('=== Token Holdings ===');
    const sortedTokens = portfolio.tokens
      .filter(t => t.value > 1) // Filter dust
      .sort((a, b) => b.value - a.value);
    
    for (const token of sortedTokens.slice(0, 10)) {
      console.log(`${token.token_symbol}: ${token.balance.toFixed(4)} ($${token.value.toFixed(2)})`);
    }
    console.log();
    
    console.log('=== DeFi Positions ===');
    for (const position of portfolio.positions) {
      console.log(`${position.program}: $${position.position_value.toFixed(2)}`);
    }
    
  } catch (error) {
    console.error('Error:', error);
  }
}

main();
