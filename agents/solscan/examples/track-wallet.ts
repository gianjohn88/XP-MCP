/**
 * Example: Track Wallet Activity
 * 
 * Monitors transfers and DeFi activities for a wallet.
 */

const SOLSCAN_API_KEY = process.env.SOLSCAN_API_KEY;
const BASE_URL = 'https://pro-api.solscan.io/v2.0';

interface Transfer {
  block_time: number;
  tx_hash: string;
  from_address: string;
  to_address: string;
  token_address: string;
  amount: number;
  token_decimals: number;
  flow: 'in' | 'out';
}

interface DefiActivity {
  block_time: number;
  tx_hash: string;
  activity_type: string;
  platform: string;
  amount_info: {
    token1: string;
    amount1: number;
    token1_decimals: number;
    token2: string;
    amount2: number;
    token2_decimals: number;
  };
  value: number;
}

async function getTransfers(address: string, pageSize = 20): Promise<Transfer[]> {
  const url = new URL('/account/transfer', BASE_URL);
  url.searchParams.set('address', address);
  url.searchParams.set('page_size', pageSize.toString());

  const response = await fetch(url.toString(), {
    headers: { 'token': SOLSCAN_API_KEY! },
  });

  const result = await response.json();
  return result.data || [];
}

async function getDefiActivities(address: string, pageSize = 20): Promise<DefiActivity[]> {
  const url = new URL('/account/defi/activities', BASE_URL);
  url.searchParams.set('address', address);
  url.searchParams.set('page_size', pageSize.toString());

  const response = await fetch(url.toString(), {
    headers: { 'token': SOLSCAN_API_KEY! },
  });

  const result = await response.json();
  return result.data || [];
}

function formatTimestamp(ts: number): string {
  return new Date(ts * 1000).toLocaleString();
}

function shortenAddress(addr: string): string {
  return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
}

async function main() {
  const wallet = 'YourWalletAddressHere';
  
  console.log(`=== Tracking Wallet: ${shortenAddress(wallet)} ===\n`);
  
  // Get recent transfers
  console.log('--- Recent Transfers ---');
  const transfers = await getTransfers(wallet, 10);
  
  for (const tx of transfers) {
    const amount = tx.amount / Math.pow(10, tx.token_decimals);
    const direction = tx.flow === 'in' ? '📥' : '📤';
    const other = tx.flow === 'in' ? tx.from_address : tx.to_address;
    
    console.log(`${direction} ${formatTimestamp(tx.block_time)}`);
    console.log(`   ${amount.toFixed(4)} tokens ${tx.flow === 'in' ? 'from' : 'to'} ${shortenAddress(other)}`);
    console.log(`   TX: ${shortenAddress(tx.tx_hash)}`);
    console.log();
  }
  
  // Get DeFi activities
  console.log('--- DeFi Activities ---');
  const defi = await getDefiActivities(wallet, 10);
  
  for (const activity of defi) {
    const emoji = activity.activity_type.includes('SWAP') ? '🔄' : 
                  activity.activity_type.includes('LIQ') ? '💧' : '📊';
    
    console.log(`${emoji} ${formatTimestamp(activity.block_time)}`);
    console.log(`   ${activity.activity_type} on ${activity.platform}`);
    console.log(`   Value: $${activity.value.toFixed(2)}`);
    console.log(`   TX: ${shortenAddress(activity.tx_hash)}`);
    console.log();
  }
}

main();
