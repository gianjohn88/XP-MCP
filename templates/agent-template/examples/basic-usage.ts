/**
 * {{NAME}}: Basic Usage Example
 * 
 * This example shows how to interact with the {{NAME}} API.
 */

const API_BASE = "https://api.{{name}}.com/v1";
const API_KEY = process.env.{{NAME}}_API_KEY || "";

// ============ API Functions ============

async function listResources(limit = 10): Promise<any[]> {
  const response = await fetch(`${API_BASE}/resources?limit=${limit}`, {
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
  });
  
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  
  return response.json();
}

async function getResource(id: string): Promise<any> {
  const response = await fetch(`${API_BASE}/resources/${id}`, {
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
  });
  
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  
  return response.json();
}

// ============ Main ============

async function main() {
  console.log("=== {{NAME}} Basic Usage ===\n");

  try {
    // List resources
    console.log("1. Listing resources...");
    const resources = await listResources(5);
    console.log(`   Found ${resources.length} resources\n`);

    // Get specific resource
    if (resources.length > 0) {
      console.log("2. Getting specific resource...");
      const resource = await getResource(resources[0].id);
      console.log(`   Resource: ${JSON.stringify(resource, null, 2)}`);
    }

    console.log("\n✅ Done!");
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

main();
