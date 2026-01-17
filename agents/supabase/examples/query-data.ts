// Example: Query Supabase data
const PROJECT_REF = process.env.SUPABASE_PROJECT_REF;
const API_KEY = process.env.SUPABASE_API_KEY;

async function queryTable(table: string) {
  const response = await fetch(`https://${PROJECT_REF}.supabase.co/rest/v1/${table}?select=*`, {
    headers: { 'apikey': API_KEY!, 'Authorization': `Bearer ${API_KEY}` },
  });
  return response.json();
}

async function main() {
  const data = await queryTable('users');
  console.log(data);
}
main().catch(console.error);
