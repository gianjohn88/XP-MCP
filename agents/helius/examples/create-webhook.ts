/**
 * Example: Create a webhook to monitor NFT sales for a collection
 */

const HELIUS_API_KEY = process.env.HELIUS_API_KEY;
const API_URL = `https://api.helius.xyz/v0/webhooks?api-key=${HELIUS_API_KEY}`;

interface Webhook {
  webhookID: string;
  wallet: string;
  webhookURL: string;
  transactionTypes: string[];
  accountAddresses: string[];
  webhookType: string;
}

async function createWebhook(params: {
  webhookURL: string;
  transactionTypes: string[];
  accountAddresses: string[];
  webhookType?: 'enhanced' | 'raw' | 'discord';
}): Promise<Webhook> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`API error: ${response.status} - ${error}`);
  }

  return response.json();
}

async function getAllWebhooks(): Promise<Webhook[]> {
  const response = await fetch(API_URL);
  
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}

async function deleteWebhook(webhookId: string): Promise<void> {
  const response = await fetch(`https://api.helius.xyz/v0/webhooks/${webhookId}?api-key=${HELIUS_API_KEY}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
}

async function main() {
  const command = process.argv[2];
  
  if (!HELIUS_API_KEY) {
    console.error('Error: HELIUS_API_KEY environment variable required');
    process.exit(1);
  }

  switch (command) {
    case 'create': {
      const webhookURL = process.argv[3];
      const address = process.argv[4];
      
      if (!webhookURL || !address) {
        console.error('Usage: npx tsx create-webhook.ts create <webhook_url> <address>');
        process.exit(1);
      }

      console.log('\nCreating webhook...\n');
      
      const webhook = await createWebhook({
        webhookURL,
        transactionTypes: ['NFT_SALE', 'NFT_LISTING', 'NFT_BID'],
        accountAddresses: [address],
        webhookType: 'enhanced',
      });

      console.log('✅ Webhook created successfully!\n');
      console.log(`ID:      ${webhook.webhookID}`);
      console.log(`URL:     ${webhook.webhookURL}`);
      console.log(`Types:   ${webhook.transactionTypes.join(', ')}`);
      console.log(`Addresses: ${webhook.accountAddresses.length}`);
      break;
    }

    case 'list': {
      console.log('\nFetching webhooks...\n');
      
      const webhooks = await getAllWebhooks();
      
      if (webhooks.length === 0) {
        console.log('No webhooks found.');
        return;
      }

      console.log(`Found ${webhooks.length} webhook(s):\n`);
      
      for (const webhook of webhooks) {
        console.log(`📌 ${webhook.webhookID}`);
        console.log(`   URL:     ${webhook.webhookURL}`);
        console.log(`   Types:   ${webhook.transactionTypes.join(', ')}`);
        console.log(`   Addresses: ${webhook.accountAddresses.length}`);
        console.log('');
      }
      break;
    }

    case 'delete': {
      const webhookId = process.argv[3];
      
      if (!webhookId) {
        console.error('Usage: npx tsx create-webhook.ts delete <webhook_id>');
        process.exit(1);
      }

      console.log(`\nDeleting webhook ${webhookId}...`);
      await deleteWebhook(webhookId);
      console.log('✅ Webhook deleted successfully!');
      break;
    }

    default:
      console.log('Helius Webhook Manager\n');
      console.log('Commands:');
      console.log('  create <webhook_url> <address>  - Create a new webhook');
      console.log('  list                            - List all webhooks');
      console.log('  delete <webhook_id>             - Delete a webhook');
  }
}

main().catch(console.error);
