// Example: Redis caching
import { createClient } from 'redis';

async function main() {
  const client = createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });
  await client.connect();
  
  // Set with TTL
  await client.setEx('user:123', 3600, JSON.stringify({ name: 'John', email: 'john@example.com' }));
  
  // Get
  const user = await client.get('user:123');
  console.log('User:', JSON.parse(user || '{}'));
  
  await client.disconnect();
}
main().catch(console.error);
