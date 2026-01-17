import express from 'express';
import cors from 'cors';
import { createClient } from 'redis';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { apiClients, executeAgentTool, getImplementedAgents, getAgentTools } from './api-clients.js';
import mcpRouter, { setAgentData } from './mcp-sse.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Redis for rate limiting and API keys
const redis = createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });
redis.connect().catch(console.error);

// Rate limit: 100 requests per minute per API key
const RATE_LIMIT = 100;
const RATE_WINDOW = 60;

// Load agent tools definitions
const AGENTS_DIR = path.join(__dirname, '../../agents');
const agentTools: Record<string, any[]> = {};
const agentDocs: Record<string, string> = {};

function loadAgents() {
  if (!fs.existsSync(AGENTS_DIR)) {
    console.log('Agents directory not found, using placeholder');
    return;
  }
  
  const agents = fs.readdirSync(AGENTS_DIR).filter(f => 
    fs.statSync(path.join(AGENTS_DIR, f)).isDirectory()
  );
  
  for (const agent of agents) {
    // Load CLAUDE.md for documentation
    const claudePath = path.join(AGENTS_DIR, agent, 'CLAUDE.md');
    if (fs.existsSync(claudePath)) {
      agentDocs[agent] = fs.readFileSync(claudePath, 'utf-8');
    }
    
    // Load tools definition if exists
    const toolsPath = path.join(AGENTS_DIR, agent, 'mcp-server/src/tools/index.ts');
    if (fs.existsSync(toolsPath)) {
      // Parse tools from file (simplified - in production you'd compile and import)
      const content = fs.readFileSync(toolsPath, 'utf-8');
      const toolMatches = content.match(/name:\s*["']([^"']+)["']/g) || [];
      agentTools[agent] = toolMatches.map(m => m.match(/["']([^"']+)["']/)?.[1]).filter(Boolean);
    }
  }
  
  console.log(`Loaded ${Object.keys(agentDocs).length} agents`);
}

loadAgents();

// Initialize MCP SSE router with agent data
setAgentData(agentDocs, agentTools, AGENTS_DIR);

// Mount MCP router
app.use('/mcp', mcpRouter);

// Middleware: API key auth + rate limiting
async function authenticate(req: express.Request, res: express.Response, next: express.NextFunction) {
  const apiKey = req.headers['x-api-key'] as string;
  
  if (!apiKey) {
    return res.status(401).json({ error: 'Missing API key' });
  }

  // Check if key exists
  const keyData = await redis.get(`apikey:${apiKey}`);
  if (!keyData) {
    return res.status(401).json({ error: 'Invalid API key' });
  }

  // Rate limiting
  const rateLimitKey = `ratelimit:${apiKey}`;
  const requests = await redis.incr(rateLimitKey);
  
  if (requests === 1) {
    await redis.expire(rateLimitKey, RATE_WINDOW);
  }

  const keyInfo = JSON.parse(keyData);
  const limit = keyInfo.rateLimit || RATE_LIMIT;

  if (requests > limit) {
    return res.status(429).json({ error: 'Rate limit exceeded', retry_after: RATE_WINDOW });
  }

  res.setHeader('X-RateLimit-Limit', limit);
  res.setHeader('X-RateLimit-Remaining', Math.max(0, limit - requests));

  (req as any).apiKeyInfo = keyInfo;
  next();
}

// Health check
app.get('/health', async (req, res) => {
  const redisOk = redis.isOpen;
  res.json({ 
    status: redisOk ? 'ok' : 'degraded',
    redis: redisOk ? 'connected' : 'disconnected',
    agents: Object.keys(agentDocs).length,
    timestamp: new Date().toISOString() 
  });
});

// List available agents
app.get('/agents', (req, res) => {
  const agents = Object.keys(agentDocs).sort();
  res.json({ 
    count: agents.length,
    agents 
  });
});

// Get agent details
app.get('/agents/:agent', (req, res) => {
  const { agent } = req.params;
  
  if (!agentDocs[agent]) {
    return res.status(404).json({ error: 'Agent not found' });
  }
  
  res.json({
    agent,
    tools: agentTools[agent] || [],
    documentation: agentDocs[agent].slice(0, 5000) + '...' // Truncate for response
  });
});

// Get agent tools
app.get('/agents/:agent/tools', (req, res) => {
  const { agent } = req.params;
  
  if (!agentDocs[agent]) {
    return res.status(404).json({ error: 'Agent not found' });
  }
  
  res.json({
    agent,
    tools: agentTools[agent] || []
  });
});

// Get full agent documentation (for Claude context injection)
app.get('/agents/:agent/context', (req, res) => {
  const { agent } = req.params;
  
  if (!agentDocs[agent]) {
    return res.status(404).json({ error: 'Agent not found' });
  }
  
  res.type('text/markdown').send(agentDocs[agent]);
});

// Generate API key (admin endpoint)
app.post('/admin/keys', async (req, res) => {
  const adminKey = req.headers['x-admin-key'];
  if (adminKey !== process.env.ADMIN_KEY) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const apiKey = `xp_${uuidv4().replace(/-/g, '')}`;
  const keyData = {
    created: new Date().toISOString(),
    name: req.body.name || 'unnamed',
    rateLimit: req.body.rateLimit || RATE_LIMIT,
    agents: req.body.agents || '*' // '*' = all agents, or array of specific agents
  };

  await redis.set(`apikey:${apiKey}`, JSON.stringify(keyData));
  res.json({ api_key: apiKey, ...keyData });
});

// List API keys (admin endpoint)
app.get('/admin/keys', async (req, res) => {
  const adminKey = req.headers['x-admin-key'];
  if (adminKey !== process.env.ADMIN_KEY) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const keys = await redis.keys('apikey:*');
  const result = [];
  
  for (const key of keys) {
    const data = await redis.get(key);
    result.push({
      key: key.replace('apikey:', '').slice(0, 12) + '...',
      ...JSON.parse(data || '{}')
    });
  }

  res.json({ count: result.length, keys: result });
});

// Delete API key (admin endpoint)
app.delete('/admin/keys/:key', async (req, res) => {
  const adminKey = req.headers['x-admin-key'];
  if (adminKey !== process.env.ADMIN_KEY) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  await redis.del(`apikey:${req.params.key}`);
  res.json({ deleted: true });
});

// Get usage stats (admin endpoint)
app.get('/admin/stats', async (req, res) => {
  const adminKey = req.headers['x-admin-key'];
  if (adminKey !== process.env.ADMIN_KEY) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const keys = await redis.keys('apikey:*');
  const rateLimitKeys = await redis.keys('ratelimit:*');
  
  let totalRequests = 0;
  for (const key of rateLimitKeys) {
    const count = await redis.get(key);
    totalRequests += parseInt(count || '0');
  }

  res.json({
    total_api_keys: keys.length,
    active_rate_limits: rateLimitKeys.length,
    requests_this_minute: totalRequests,
    agents_available: Object.keys(agentDocs).length
  });
});

// MCP-compatible tool call endpoint
// This is the main endpoint for executing agent tools
app.post('/v1/:agent/:tool', authenticate, async (req, res) => {
  const { agent, tool } = req.params;
  const args = req.body;
  const keyInfo = (req as any).apiKeyInfo;

  // Check if agent exists
  if (!agentDocs[agent]) {
    return res.status(404).json({ error: `Agent '${agent}' not found` });
  }

  // Check if user has access to this agent
  const allowedAgents = keyInfo.agents || '*';
  if (allowedAgents !== '*' && Array.isArray(allowedAgents) && !allowedAgents.includes(agent)) {
    return res.status(403).json({ error: `No access to agent '${agent}'` });
  }

  const requestId = uuidv4();
  const startTime = Date.now();

  try {
    // Check if this agent has live API implementation
    const implementedAgents = getImplementedAgents();
    
    if (implementedAgents.includes(agent)) {
      // Execute the actual API call
      const result = await executeAgentTool(agent, tool, args);
      
      res.json({
        request_id: requestId,
        agent,
        tool,
        args,
        result,
        status: 'success',
        duration_ms: Date.now() - startTime,
        timestamp: new Date().toISOString()
      });
    } else {
      // Agent exists but no live implementation yet
      const tools = agentTools[agent] || [];
      
      res.json({
        request_id: requestId,
        agent,
        tool,
        args,
        status: 'not_implemented',
        message: `Agent '${agent}' documentation available but live API not yet wired up`,
        available_tools: tools.slice(0, 20),
        implemented_agents: implementedAgents,
        documentation: `See /agents/${agent}/context for full API documentation`,
        duration_ms: Date.now() - startTime,
        timestamp: new Date().toISOString()
      });
    }

  } catch (error: any) {
    res.status(500).json({
      request_id: requestId,
      error: error.message || 'Internal error',
      agent,
      tool,
      duration_ms: Date.now() - startTime,
      timestamp: new Date().toISOString()
    });
  }
});

// Batch tool calls
app.post('/v1/batch', authenticate, async (req, res) => {
  const { calls } = req.body;
  
  if (!Array.isArray(calls)) {
    return res.status(400).json({ error: 'calls must be an array' });
  }

  if (calls.length > 10) {
    return res.status(400).json({ error: 'Maximum 10 calls per batch' });
  }

  const results = [];
  for (const call of calls) {
    const { agent, tool, args } = call;
    
    if (!agentDocs[agent]) {
      results.push({ error: `Agent '${agent}' not found`, agent, tool });
      continue;
    }

    results.push({
      agent,
      tool,
      args,
      status: 'received',
      timestamp: new Date().toISOString()
    });
  }

  res.json({ results });
});

// OpenAPI spec endpoint
app.get('/openapi.json', (req, res) => {
  res.json({
    openapi: '3.0.0',
    info: {
      title: 'XPTech Agent API',
      version: '1.0.0',
      description: 'API for accessing specialized AI agent tools'
    },
    servers: [{ url: '/' }],
    paths: {
      '/health': { get: { summary: 'Health check', responses: { '200': { description: 'OK' } } } },
      '/agents': { get: { summary: 'List agents', responses: { '200': { description: 'OK' } } } },
      '/agents/{agent}': { get: { summary: 'Get agent details', responses: { '200': { description: 'OK' } } } },
      '/agents/{agent}/context': { get: { summary: 'Get agent documentation', responses: { '200': { description: 'OK' } } } },
      '/v1/{agent}/{tool}': { post: { summary: 'Execute tool', responses: { '200': { description: 'OK' } } } }
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`XP.WTF API server running on port ${PORT}`);
  console.log(`Agents loaded: ${Object.keys(agentDocs).length}`);
  console.log(`MCP SSE endpoints: /mcp/{agent}/sse`);
});
