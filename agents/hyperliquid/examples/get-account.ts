/**
 * Example: Get account data from Hyperliquid
 */

const API_URL = process.env.HYPERLIQUID_TESTNET === 'true'
  ? 'https://api.hyperliquid-testnet.xyz'
  : 'https://api.hyperliquid.xyz';

interface UserState {
  assetPositions: Array<{
    position: {
      coin: string;
      szi: string;
      leverage: { type: string; value: number };
      entryPx: string;
      positionValue: string;
      unrealizedPnl: string;
      returnOnEquity: string;
      liquidationPx: string;
    };
  }>;
  crossMarginSummary: {
    accountValue: string;
    totalNtlPos: string;
    totalMarginUsed: string;
    withdrawable: string;
  };
}

async function getUserState(user: string): Promise<UserState> {
  const response = await fetch(`${API_URL}/info`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'clearinghouseState', user }),
  });
  if (!response.ok) throw new Error(`Get user state failed: ${response.status}`);
  return response.json();
}

async function main() {
  const userAddress = process.argv[2] || process.env.HYPERLIQUID_WALLET_ADDRESS;

  if (!userAddress) {
    console.log('\n═══════════════════════════════════════════════════════════');
    console.log('📊 Hyperliquid Account Data');
    console.log('═══════════════════════════════════════════════════════════\n');
    
    console.log('⚠️  No wallet address provided.\n');
    
    console.log('Usage:');
    console.log('───────────────────────────────────────────────────────────');
    console.log('  npx tsx get-account.ts 0x...');
    console.log('');
    console.log('Or set environment variable:');
    console.log('  export HYPERLIQUID_WALLET_ADDRESS=0x...');
    console.log('───────────────────────────────────────────────────────────\n');

    console.log('═══════════════════════════════════════════════════════════\n');
    return;
  }

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('📊 Hyperliquid Account Data');
  console.log('═══════════════════════════════════════════════════════════\n');

  const state = await getUserState(userAddress);

  console.log(`Account: ${userAddress.slice(0, 6)}...${userAddress.slice(-4)}`);
  console.log('───────────────────────────────────────────────────────────');
  console.log(`  Account Value:    $${parseFloat(state.crossMarginSummary.accountValue).toLocaleString()}`);
  console.log(`  Total Position:   $${parseFloat(state.crossMarginSummary.totalNtlPos).toLocaleString()}`);
  console.log(`  Margin Used:      $${parseFloat(state.crossMarginSummary.totalMarginUsed).toLocaleString()}`);
  console.log(`  Withdrawable:     $${parseFloat(state.crossMarginSummary.withdrawable).toLocaleString()}`);
  console.log('───────────────────────────────────────────────────────────\n');

  if (state.assetPositions.length > 0) {
    console.log('Positions:');
    console.log('───────────────────────────────────────────────────────────');
    
    for (const { position } of state.assetPositions) {
      const size = parseFloat(position.szi);
      if (size !== 0) {
        const side = size > 0 ? 'Long' : 'Short';
        const pnl = parseFloat(position.unrealizedPnl);
        const pnlSign = pnl >= 0 ? '+' : '';
        const roe = parseFloat(position.returnOnEquity) * 100;
        
        console.log(`  ${position.coin} ${side} ${Math.abs(size)}`);
        console.log(`    Entry: $${parseFloat(position.entryPx).toLocaleString()}`);
        console.log(`    PnL: ${pnlSign}$${pnl.toLocaleString()} (${pnlSign}${roe.toFixed(2)}%)`);
        console.log(`    Leverage: ${position.leverage.value}x ${position.leverage.type}`);
        console.log(`    Liq Price: $${parseFloat(position.liquidationPx).toLocaleString()}`);
        console.log('');
      }
    }
  } else {
    console.log('No open positions.\n');
  }

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
