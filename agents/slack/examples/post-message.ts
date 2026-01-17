// Example: Post Slack message
const TOKEN = process.env.SLACK_BOT_TOKEN;

async function postMessage(channel: string, text: string) {
  const response = await fetch('https://slack.com/api/chat.postMessage', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ channel, text }),
  });
  return response.json();
}

async function main() {
  const result = await postMessage('#general', 'Hello from API!');
  console.log(result);
}
main().catch(console.error);
