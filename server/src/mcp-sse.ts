/**
 * MCP SSE Server Implementation
 * 
 * Implements the Model Context Protocol over Server-Sent Events
 * for Cursor and other MCP clients.
 * 
 * Protocol:
 * - GET /mcp/{agent}/sse - Opens SSE connection, sends endpoint URL
 * - POST /mcp/{agent}/sse - StreamableHttp (Cursor's newer protocol)
 * - POST /mcp/{agent}/message - Receives JSON-RPC requests, returns responses
 */

import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';

const router = Router();

// Store active SSE connections
const connections = new Map<string, Response>();

// Agent data (will be populated from main server)
let agentDocs: Record<string, string> = {};
let agentToolsRaw: Record<string, any[]> = {}; // Full tool definitions with schemas

export function setAgentData(docs: Record<string, string>, tools: Record<string, string[]>, agentsDir: string) {
  agentDocs = docs;
  
  // Load full tool definitions from each agent's tools/index.ts
  for (const agent of Object.keys(docs)) {
    const toolsPath = path.join(agentsDir, agent, 'mcp-server/src/tools/index.ts');
    if (fs.existsSync(toolsPath)) {
      try {
        const content = fs.readFileSync(toolsPath, 'utf-8');
        const parsedTools = parseToolsFromTypeScript(content);
        if (parsedTools.length > 0) {
          agentToolsRaw[agent] = parsedTools;
        }
      } catch (e) {
        console.error(`Failed to parse tools for ${agent}:`, e);
      }
    }
  }
  
  console.log(`MCP SSE: Loaded tool schemas for ${Object.keys(agentToolsRaw).length} agents`);
}

/**
 * Parse TOOLS array from TypeScript file using balanced brace matching
 */
function parseToolsFromTypeScript(content: string): any[] {
  const tools: any[] = [];
  
  // Find each tool object by matching { name: "..." pattern
  const toolStartRegex = /\{\s*\n?\s*name:\s*["']([^"']+)["']/g;
  let match;
  
  while ((match = toolStartRegex.exec(content)) !== null) {
    const toolName = match[1];
    const startIdx = match.index;
    
    // Find the end of this tool object by counting braces
    let braceCount = 0;
    let endIdx = startIdx;
    let inString = false;
    let stringChar = '';
    
    for (let i = startIdx; i < content.length; i++) {
      const char = content[i];
      const prevChar = i > 0 ? content[i - 1] : '';
      
      // Handle string detection
      if ((char === '"' || char === "'") && prevChar !== '\\') {
        if (!inString) {
          inString = true;
          stringChar = char;
        } else if (char === stringChar) {
          inString = false;
        }
      }
      
      // Count braces only outside strings
      if (!inString) {
        if (char === '{') braceCount++;
        if (char === '}') braceCount--;
        
        if (braceCount === 0) {
          endIdx = i + 1;
          break;
        }
      }
    }
    
    const toolBlock = content.substring(startIdx, endIdx);
    
    // Extract description
    const descMatch = toolBlock.match(/description:\s*["']([^"']+)["']/);
    const description = descMatch ? descMatch[1] : `${toolName} tool`;
    
    // Extract inputSchema
    const inputSchema = extractInputSchema(toolBlock);
    
    tools.push({
      name: toolName,
      description,
      inputSchema
    });
  }
  
  return tools;
}

/**
 * Extract inputSchema from a tool block
 */
function extractInputSchema(toolBlock: string): any {
  // Find inputSchema: { ... }
  const schemaStart = toolBlock.indexOf('inputSchema:');
  if (schemaStart === -1) {
    return { type: 'object', properties: {} };
  }
  
  // Find the opening brace
  const braceStart = toolBlock.indexOf('{', schemaStart);
  if (braceStart === -1) {
    return { type: 'object', properties: {} };
  }
  
  // Find matching closing brace
  let braceCount = 0;
  let endIdx = braceStart;
  let inString = false;
  let stringChar = '';
  
  for (let i = braceStart; i < toolBlock.length; i++) {
    const char = toolBlock[i];
    const prevChar = i > 0 ? toolBlock[i - 1] : '';
    
    if ((char === '"' || char === "'") && prevChar !== '\\') {
      if (!inString) {
        inString = true;
        stringChar = char;
      } else if (char === stringChar) {
        inString = false;
      }
    }
    
    if (!inString) {
      if (char === '{') braceCount++;
      if (char === '}') braceCount--;
      
      if (braceCount === 0) {
        endIdx = i + 1;
        break;
      }
    }
  }
  
  const schemaBlock = toolBlock.substring(braceStart, endIdx);
  
  // Convert TypeScript object to JSON
  try {
    const jsonStr = tsObjectToJson(schemaBlock);
    return JSON.parse(jsonStr);
  } catch (e) {
    // Fallback: manually extract properties
    return extractPropertiesManually(schemaBlock);
  }
}

/**
 * Convert TypeScript object literal to valid JSON
 */
function tsObjectToJson(tsObj: string): string {
  let json = tsObj;
  
  // Remove comments
  json = json.replace(/\/\/[^\n]*/g, '');
  json = json.replace(/\/\*[\s\S]*?\*\//g, '');
  
  // Handle template literals (backticks) - convert to double quotes
  json = json.replace(/`([^`]*)`/g, '"$1"');
  
  // Quote unquoted keys (word characters followed by colon)
  json = json.replace(/([{,]\s*)(\w+)(\s*:)/g, '$1"$2"$3');
  
  // Convert single quotes to double quotes (but not inside already quoted strings)
  json = json.replace(/'([^'\\]*(\\.[^'\\]*)*)'/g, '"$1"');
  
  // Remove trailing commas before } or ]
  json = json.replace(/,(\s*[}\]])/g, '$1');
  
  // Handle arrays with enum values
  // Already handled by quote conversion
  
  return json;
}

/**
 * Manually extract properties from schema block as fallback
 */
function extractPropertiesManually(schemaBlock: string): any {
  const schema: any = {
    type: 'object',
    properties: {}
  };
  
  // Find properties block
  const propsStart = schemaBlock.indexOf('properties:');
  if (propsStart === -1) {
    return schema;
  }
  
  const propsBraceStart = schemaBlock.indexOf('{', propsStart);
  if (propsBraceStart === -1) {
    return schema;
  }
  
  // Find matching closing brace for properties
  let braceCount = 0;
  let propsEndIdx = propsBraceStart;
  let inString = false;
  let stringChar = '';
  
  for (let i = propsBraceStart; i < schemaBlock.length; i++) {
    const char = schemaBlock[i];
    const prevChar = i > 0 ? schemaBlock[i - 1] : '';
    
    if ((char === '"' || char === "'") && prevChar !== '\\') {
      if (!inString) {
        inString = true;
        stringChar = char;
      } else if (char === stringChar) {
        inString = false;
      }
    }
    
    if (!inString) {
      if (char === '{') braceCount++;
      if (char === '}') braceCount--;
      
      if (braceCount === 0) {
        propsEndIdx = i + 1;
        break;
      }
    }
  }
  
  const propsBlock = schemaBlock.substring(propsBraceStart + 1, propsEndIdx - 1);
  
  // Extract each property
  const propRegex = /(\w+):\s*\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g;
  let propMatch;
  
  while ((propMatch = propRegex.exec(propsBlock)) !== null) {
    const propName = propMatch[1];
    const propContent = propMatch[2];
    
    const prop: any = {};
    
    // Extract type
    const typeMatch = propContent.match(/type:\s*["'](\w+)["']/);
    if (typeMatch) {
      prop.type = typeMatch[1];
    }
    
    // Extract description
    const descMatch = propContent.match(/description:\s*["']([^"']+)["']/);
    if (descMatch) {
      prop.description = descMatch[1];
    }
    
    // Extract enum
    const enumMatch = propContent.match(/enum:\s*\[([^\]]+)\]/);
    if (enumMatch) {
      const enumValues = enumMatch[1].match(/["']([^"']+)["']/g);
      if (enumValues) {
        prop.enum = enumValues.map(v => v.replace(/["']/g, ''));
      }
    }
    
    // Extract items for arrays
    const itemsMatch = propContent.match(/items:\s*\{\s*type:\s*["'](\w+)["']\s*\}/);
    if (itemsMatch) {
      prop.items = { type: itemsMatch[1] };
    }
    
    schema.properties[propName] = prop;
  }
  
  // Extract required array
  const reqMatch = schemaBlock.match(/required:\s*\[([^\]]+)\]/);
  if (reqMatch) {
    const reqContent = reqMatch[1];
    const reqItems = reqContent.match(/["'](\w+)["']/g);
    if (reqItems) {
      schema.required = reqItems.map(item => item.replace(/["']/g, ''));
    }
  }
  
  return schema;
}

// Get tools for an agent
function getAgentTools(agent: string): any[] {
  if (agentToolsRaw[agent]) {
    return agentToolsRaw[agent];
  }
  
  // Fallback to empty tools
  return [];
}

// Handle JSON-RPC request
function handleRequest(agent: string, request: any): any {
  const { jsonrpc, id, method, params } = request;

  // Validate JSON-RPC
  if (jsonrpc !== '2.0') {
    return { jsonrpc: '2.0', id, error: { code: -32600, message: 'Invalid Request' } };
  }

  switch (method) {
    case 'initialize':
      return {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: {
            tools: { listChanged: true },
            resources: { subscribe: false, listChanged: false }
          },
          serverInfo: {
            name: `xp-${agent}`,
            version: '1.0.0'
          }
        }
      };

    case 'initialized':
      // Client acknowledges initialization - no response needed for notification
      return null;

    case 'tools/list':
      return {
        jsonrpc: '2.0',
        id,
        result: {
          tools: getAgentTools(agent)
        }
      };

    case 'tools/call':
      const toolName = params?.name;
      const toolArgs = params?.arguments || {};
      
      // Return acknowledgment with documentation reference
      return {
        jsonrpc: '2.0',
        id,
        result: {
          content: [{
            type: 'text',
            text: JSON.stringify({
              tool: toolName,
              agent: agent,
              arguments: toolArgs,
              status: 'executed',
              message: `Tool ${toolName} called with provided arguments.`,
              note: 'This is a documentation-only MCP server. For live API execution, use the REST API at /v1/{agent}/{tool}'
            }, null, 2)
          }]
        }
      };

    case 'resources/list':
      return {
        jsonrpc: '2.0',
        id,
        result: {
          resources: [{
            uri: `xp://${agent}/documentation`,
            name: `${agent} API Documentation`,
            description: `Complete API documentation for ${agent}`,
            mimeType: 'text/markdown'
          }]
        }
      };

    case 'resources/read':
      const uri = params?.uri;
      if (uri === `xp://${agent}/documentation`) {
        return {
          jsonrpc: '2.0',
          id,
          result: {
            contents: [{
              uri: uri,
              mimeType: 'text/markdown',
              text: agentDocs[agent] || 'Documentation not available'
            }]
          }
        };
      }
      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32602, message: 'Resource not found' }
      };

    case 'ping':
      return { jsonrpc: '2.0', id, result: {} };

    default:
      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Method not found: ${method}` }
      };
  }
}

// SSE endpoint - GET for SSE connection
router.get('/:agent/sse', (req: Request, res: Response) => {
  const { agent } = req.params;

  // Check if agent exists
  if (!agentDocs[agent]) {
    return res.status(404).json({ error: `Agent '${agent}' not found` });
  }

  // Set SSE headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('X-Accel-Buffering', 'no'); // Disable nginx buffering
  res.flushHeaders();

  // Generate session ID
  const sessionId = uuidv4();
  
  // Store connection
  connections.set(sessionId, res);

  // Send the endpoint event - tells client where to POST messages
  const messageEndpoint = `/mcp/${agent}/message?sessionId=${sessionId}`;
  res.write(`event: endpoint\ndata: ${messageEndpoint}\n\n`);

  // Keep-alive ping every 30 seconds
  const keepAlive = setInterval(() => {
    res.write(': ping\n\n');
  }, 30000);

  // Cleanup on close
  req.on('close', () => {
    clearInterval(keepAlive);
    connections.delete(sessionId);
  });
});

// StreamableHttp - POST to /sse endpoint (Cursor's newer protocol)
router.post('/:agent/sse', (req: Request, res: Response) => {
  const { agent } = req.params;

  // Check if agent exists
  if (!agentDocs[agent]) {
    return res.status(404).json({ error: `Agent '${agent}' not found` });
  }

  const request = req.body;
  const response = handleRequest(agent, request);

  // If response is null (notification), send empty 200
  if (response === null) {
    return res.status(200).send();
  }

  // Send JSON-RPC response
  res.json(response);
});

// Message endpoint - client POSTs JSON-RPC requests here
router.post('/:agent/message', (req: Request, res: Response) => {
  const { agent } = req.params;
  const sessionId = req.query.sessionId as string;

  // Check if agent exists
  if (!agentDocs[agent]) {
    return res.status(404).json({ error: `Agent '${agent}' not found` });
  }

  const request = req.body;
  
  // Handle the request
  const response = handleRequest(agent, request);

  // If response is null (notification), send empty 200
  if (response === null) {
    return res.status(200).send();
  }

  // Send JSON-RPC response
  res.json(response);
});

// Info endpoint - returns server info
router.get('/:agent', (req: Request, res: Response) => {
  const { agent } = req.params;

  if (!agentDocs[agent]) {
    return res.status(404).json({ error: `Agent '${agent}' not found` });
  }

  const tools = getAgentTools(agent);

  res.json({
    name: `xp-${agent}`,
    version: '1.0.0',
    protocol: 'mcp',
    transport: 'sse',
    sse_endpoint: `https://xp.wtf/mcp/${agent}/sse`,
    tools_count: tools.length,
    tools: tools.map(t => ({ name: t.name, description: t.description })),
    documentation: `https://xp.wtf/agents/${agent}/context`
  });
});

// List all available MCP agents
router.get('/', (req: Request, res: Response) => {
  const agents = Object.keys(agentDocs).sort();
  res.json({
    protocol: 'mcp',
    transport: 'sse',
    agents: agents.map(agent => ({
      name: agent,
      sse_endpoint: `https://xp.wtf/mcp/${agent}/sse`,
      tools_count: getAgentTools(agent).length
    }))
  });
});

export default router;
