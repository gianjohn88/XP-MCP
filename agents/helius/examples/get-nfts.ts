/**
 * Example: Get all NFTs owned by a wallet using Helius DAS API
 */

const HELIUS_API_KEY = process.env.HELIUS_API_KEY;
const RPC_URL = `https://mainnet.helius-rpc.com/?api-key=${HELIUS_API_KEY}`;

interface Asset {
  id: string;
  interface: string;
  content: {
    metadata: {
      name: string;
      symbol: string;
    };
    links?: {
      image?: string;
    };
  };
  grouping?: Array<{
    group_key: string;
    group_value: string;
  }>;
  ownership: {
    owner: string;
  };
  burnt: boolean;
}

async function getAssetsByOwner(ownerAddress: string, page = 1, limit = 100) {
  const response = await fetch(RPC_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 'get-assets',
      method: 'getAssetsByOwner',
      params: {
        ownerAddress,
        page,
        limit,
        displayOptions: {
          showFungible: false,
          showNativeBalance: false,
        },
      },
    }),
  });

  const data = await response.json();
  return data.result;
}

async function getAllNFTs(walletAddress: string): Promise<Asset[]> {
  const allAssets: Asset[] = [];
  let page = 1;
  const limit = 1000;

  while (true) {
    console.log(`Fetching page ${page}...`);
    const result = await getAssetsByOwner(walletAddress, page, limit);
    
    // Filter for NFTs only (not fungible tokens)
    const nfts = result.items.filter((asset: Asset) => 
      !asset.burnt && 
      (asset.interface === 'V1_NFT' || 
       asset.interface === 'ProgrammableNFT' ||
       asset.interface === 'V1_PRINT')
    );
    
    allAssets.push(...nfts);
    
    if (result.items.length < limit) break;
    page++;
  }

  return allAssets;
}

async function main() {
  const walletAddress = process.argv[2];
  
  if (!walletAddress) {
    console.error('Usage: npx tsx get-nfts.ts <wallet_address>');
    process.exit(1);
  }

  if (!HELIUS_API_KEY) {
    console.error('Error: HELIUS_API_KEY environment variable required');
    process.exit(1);
  }

  console.log(`\nFetching NFTs for: ${walletAddress}\n`);
  
  const nfts = await getAllNFTs(walletAddress);
  
  console.log(`Found ${nfts.length} NFTs:\n`);
  
  // Group by collection
  const byCollection = new Map<string, Asset[]>();
  
  for (const nft of nfts) {
    const collection = nft.grouping?.find(g => g.group_key === 'collection')?.group_value || 'Unknown';
    if (!byCollection.has(collection)) {
      byCollection.set(collection, []);
    }
    byCollection.get(collection)!.push(nft);
  }

  for (const [collection, items] of byCollection) {
    console.log(`\n📁 Collection: ${collection.slice(0, 8)}... (${items.length} items)`);
    for (const nft of items.slice(0, 5)) {
      console.log(`   - ${nft.content.metadata.name}`);
    }
    if (items.length > 5) {
      console.log(`   ... and ${items.length - 5} more`);
    }
  }
}

main().catch(console.error);
