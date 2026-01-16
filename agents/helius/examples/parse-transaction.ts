/**
 * Example: Parse transactions into human-readable format using Helius Enhanced Transactions API
 */

const HELIUS_API_KEY = process.env.HELIUS_API_KEY;
const API_URL = `https://api.helius.xyz/v0/transactions?api-key=${HELIUS_API_KEY}`;

interface EnhancedTransaction {
  signature: string;
  slot: number;
  timestamp: number;
  type: string;
  source: string;
  fee: number;
  feePayer: string;
  description: string;
  nativeTransfers: Array<{
    fromUserAccount: string;
    toUserAccount: string;
    amount: number;
  }>;
  tokenTransfers: Array<{
    fromUserAccount: string;
    toUserAccount: string;
    tokenAmount: number;
    mint: string;
  }>;
}

async function parseTransactions(signatures: string[]): Promise<EnhancedTransaction[]> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ transactions: signatures }),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}

function formatLamports(lamports: number): string {
  return (lamports / 1e9).toFixed(6) + ' SOL';
}

function formatTimestamp(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleString();
}

async function main() {
  const signature = process.argv[2];
  
  if (!signature) {
    console.error('Usage: npx tsx parse-transaction.ts <transaction_signature>');
    process.exit(1);
  }

  if (!HELIUS_API_KEY) {
    console.error('Error: HELIUS_API_KEY environment variable required');
    process.exit(1);
  }

  console.log(`\nParsing transaction: ${signature.slice(0, 20)}...\n`);
  
  const [tx] = await parseTransactions([signature]);
  
  if (!tx) {
    console.error('Transaction not found');
    process.exit(1);
  }

  console.log('═══════════════════════════════════════════════════════════');
  console.log(`📋 Transaction Details`);
  console.log('═══════════════════════════════════════════════════════════');
  console.log(`Type:        ${tx.type}`);
  console.log(`Source:      ${tx.source}`);
  console.log(`Time:        ${formatTimestamp(tx.timestamp)}`);
  console.log(`Slot:        ${tx.slot}`);
  console.log(`Fee:         ${formatLamports(tx.fee)}`);
  console.log(`Fee Payer:   ${tx.feePayer.slice(0, 8)}...`);
  console.log('───────────────────────────────────────────────────────────');
  console.log(`📝 Description:`);
  console.log(`   ${tx.description}`);
  
  if (tx.nativeTransfers.length > 0) {
    console.log('───────────────────────────────────────────────────────────');
    console.log(`💰 SOL Transfers:`);
    for (const transfer of tx.nativeTransfers) {
      console.log(`   ${transfer.fromUserAccount.slice(0, 8)}... → ${transfer.toUserAccount.slice(0, 8)}...`);
      console.log(`   Amount: ${formatLamports(transfer.amount)}`);
    }
  }
  
  if (tx.tokenTransfers.length > 0) {
    console.log('───────────────────────────────────────────────────────────');
    console.log(`🪙 Token Transfers:`);
    for (const transfer of tx.tokenTransfers) {
      console.log(`   ${transfer.fromUserAccount.slice(0, 8)}... → ${transfer.toUserAccount.slice(0, 8)}...`);
      console.log(`   Amount: ${transfer.tokenAmount}`);
      console.log(`   Token:  ${transfer.mint.slice(0, 8)}...`);
    }
  }
  
  console.log('═══════════════════════════════════════════════════════════');
}

main().catch(console.error);
