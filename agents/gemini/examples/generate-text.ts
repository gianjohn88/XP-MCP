/**
 * Example: Generate text with Gemini
 */
const API_KEY = process.env.GEMINI_API_KEY;

async function generateContent(prompt: string) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  );
  return response.json();
}

async function main() {
  const result = await generateContent('Write a haiku about coding');
  console.log(result.candidates[0].content.parts[0].text);
}

main().catch(console.error);
