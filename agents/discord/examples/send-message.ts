// Example: Send Discord message
const BOT_TOKEN = process.env.DISCORD_BOT_TOKEN;

async function sendMessage(channelId: string, content: string) {
  const response = await fetch(`https://discord.com/api/v10/channels/${channelId}/messages`, {
    method: 'POST',
    headers: { 'Authorization': `Bot ${BOT_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ content }),
  });
  return response.json();
}

async function main() {
  const result = await sendMessage('CHANNEL_ID', 'Hello from API!');
  console.log(result);
}
main().catch(console.error);
