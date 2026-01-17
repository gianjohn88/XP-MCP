// Example: Add Mailchimp subscriber
const API_KEY = process.env.MAILCHIMP_API_KEY!;
const dc = API_KEY.split('-').pop();

async function addSubscriber(listId: string, email: string) {
  const response = await fetch(`https://${dc}.api.mailchimp.com/3.0/lists/${listId}/members`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${Buffer.from(`anystring:${API_KEY}`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email_address: email, status: 'subscribed' }),
  });
  return response.json();
}

async function main() {
  const result = await addSubscriber('your-list-id', 'test@example.com');
  console.log(result);
}
main().catch(console.error);
