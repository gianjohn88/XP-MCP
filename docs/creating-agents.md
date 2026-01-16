# Creating New Agents

This guide explains how to create a new specialist agent.

## Quick Start

### 1. Create Directory Structure

```bash
mkdir -p agents/myapi/{examples,mcp-server/src/{clients,tools,resources}}
```

### 2. Create CLAUDE.md

This is the most important file. It contains all API knowledge.

```markdown
# MyAPI Specialist Agent

> **You are a MyAPI specialist.** You have complete knowledge of MyAPI including all endpoints, authentication, and best practices. You DO NOT hallucinate.

## API Overview
| API | Base URL | Auth |
|-----|----------|------|
| Main API | `https://api.myapi.com/v1` | API Key |

## Authentication
\`\`\`typescript
headers: {
  'Authorization': 'Bearer YOUR_API_KEY'
}
\`\`\`

## Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| /users | GET | List users |
| /users/{id} | GET | Get user |

## Schemas
\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
}
\`\`\`

## DO NOT
1. DO NOT guess endpoint URLs
2. DO NOT hardcode IDs

## ALWAYS
1. ALWAYS validate parameters
2. ALWAYS handle errors
```

### 3. Create MCP Server

**package.json:**
```json
{
  "name": "@agent-specialists/myapi-mcp",
  "version": "1.0.0",
  "type": "module",
  "main": "dist/index.js",
  "scripts": {
    "dev": "tsx src/index.ts",
    "build": "tsc"
  },
  "dependencies": {
    "@modelcontextprotocol/sdk": "^1.0.0"
  },
  "devDependencies": {
    "tsx": "^4.0.0",
    "typescript": "^5.3.0"
  }
}
```

**src/index.ts:**
```typescript
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const TOOLS = [
  {
    name: "myapi_get_users",
    description: "Get list of users",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Max results" },
      },
    },
  },
];

const server = new Server(
  { name: "myapi-mcp", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: TOOLS,
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  
  // Implement tool logic
  const result = await handleTool(name, args);
  
  return {
    content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
  };
});

async function handleTool(name: string, args: any) {
  switch (name) {
    case "myapi_get_users":
      return fetchUsers(args.limit);
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

async function fetchUsers(limit = 10) {
  const response = await fetch(`https://api.myapi.com/v1/users?limit=${limit}`, {
    headers: { 'Authorization': `Bearer ${process.env.MYAPI_KEY}` },
  });
  return response.json();
}

const transport = new StdioServerTransport();
server.connect(transport);
```

### 4. Create mcp-config.json

```json
{
  "mcpServers": {
    "myapi": {
      "command": "npx",
      "args": ["tsx", "agents/myapi/mcp-server/src/index.ts"],
      "env": {
        "MYAPI_KEY": "${MYAPI_KEY}"
      }
    }
  }
}
```

### 5. Add Examples

**examples/basic.ts:**
```typescript
const API_KEY = process.env.MYAPI_KEY;

async function getUsers() {
  const response = await fetch('https://api.myapi.com/v1/users', {
    headers: { 'Authorization': `Bearer ${API_KEY}` },
  });
  return response.json();
}

getUsers().then(console.log);
```

### 6. Create errors.md

```markdown
# MyAPI Errors

## 401 - Unauthorized
**Cause:** Invalid API key
**Solution:** Check your API key is correct

## 429 - Rate Limited
**Cause:** Too many requests
**Solution:** Implement exponential backoff
```

### 7. Update .cursorrules

Add your agent to the routing table:

```markdown
| MyAPI, users, data | MyAPI Agent | `agents/myapi/CLAUDE.md` |
```

## CLAUDE.md Best Practices

### 1. Be Comprehensive

Include every endpoint, every field, every parameter. The AI can only use what you document.

### 2. Use TypeScript Schemas

```typescript
interface User {
  id: string;           // Unique identifier
  name: string;         // Display name
  email: string;        // Email address
  created_at: string;   // ISO timestamp
}
```

### 3. Include Working Examples

```typescript
// ✅ This actually works
const users = await fetch('https://api.myapi.com/v1/users', {
  headers: { 'Authorization': `Bearer ${API_KEY}` },
});
```

### 4. Document Errors

```markdown
## Common Errors

### 400 - Bad Request
- Missing required parameter
- Invalid parameter format

### 401 - Unauthorized
- Invalid API key
- Expired token
```

### 5. Add DO NOT / ALWAYS Rules

```markdown
## DO NOT
1. DO NOT guess endpoint URLs
2. DO NOT hardcode IDs
3. DO NOT skip pagination

## ALWAYS
1. ALWAYS validate input
2. ALWAYS handle errors
3. ALWAYS use documented endpoints
```

## Testing Your Agent

### 1. Test MCP Server

```bash
cd agents/myapi/mcp-server
npm install
npm run dev
```

### 2. Test in Cursor

Add to your MCP config and try:

```
User: Get users from MyAPI
AI: [Uses myapi_get_users tool]
```

### 3. Verify Context

Ask the AI about your API:

```
User: Read agents/myapi/CLAUDE.md and tell me about the API
AI: [Reads CLAUDE.md and explains]
```

## Checklist

- [ ] CLAUDE.md with complete API documentation
- [ ] MCP server with all tools
- [ ] mcp-config.json
- [ ] README.md
- [ ] errors.md
- [ ] At least 2 examples
- [ ] Added to .cursorrules
- [ ] Tested MCP server
- [ ] Tested in Cursor
