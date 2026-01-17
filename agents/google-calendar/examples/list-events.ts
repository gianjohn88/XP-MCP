// Example: List Google Calendar events
const TOKEN = process.env.GOOGLE_ACCESS_TOKEN;

async function listEvents() {
  const response = await fetch(`https://www.googleapis.com/calendar/v3/calendars/primary/events?maxResults=10&orderBy=startTime&singleEvents=true&timeMin=${new Date().toISOString()}`, {
    headers: { 'Authorization': `Bearer ${TOKEN}` },
  });
  return response.json();
}

async function main() {
  const events = await listEvents();
  console.log(events);
}
main().catch(console.error);
