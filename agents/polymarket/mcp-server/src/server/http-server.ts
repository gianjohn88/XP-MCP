/**
 * HTTP/SSE Server for Hosted MCP
 * 
 * This allows you to host the MCP server as a service that users connect to
 * via HTTP instead of spawning locally.
 * 
 * Architecture:
 * - Users get an API key from you
 * - They configure their MCP client to connect to your server
 * - You handle all Polymarket API calls centrally
 * - You can track usage, rate limit per user, bill, etc.
 */

import http from "http";
import { URL } from "url";
import { 
  GammaClient, 
  ClobClient, 
  DataClient,
  Cache,
  RateLimiter,
  Logger,
  PolymarketError,
} from "../clients/index.js";
import { TOOLS } from "../tools/index.js";
import { RESOURCES } from "../resources/index.js";

// ============ Configuration ============

const config = {
  port: parseInt(process.env.PORT || "3000"),
  host: process.env.HOST || "0.0.0.0",
  
  // Polymarket API
  gamma: {
    baseUrl: process.env.POLYMARKET_GAMMA_URL || "https://gamma-api.polymarket.com",
    timeout: 30000,
  },
  clob: {
    baseUrl: process.env.POLYMARKET_CLOB_URL || "https://clob.polymarket.com",
    wsUrl: process.env.POLYMARKET_WS_URL || "wss://ws-subscriptions-clob.polymarket.com/ws",
    timeout: 30000,
  },
  data: {
    baseUrl: process.env.POLYMARKET_DATA_URL || "https://data-api.polymarket.com",
    timeout: 30000,
  },
  
  // Server settings
  cache: {
    ttl: parseInt(process.env.CACHE_TTL || "60000"),
    maxSize: parseInt(process.env.CACHE_MAX_SIZE || "10000"), // Larger for hosted
  },
  rateLimit: {
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX || "1000"), // Per minute globally
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW || "60000"),
  },
  userRateLimit: {
    maxRequests: parseInt(process.env.USER_RATE_LIMIT_MAX || "100"), // Per user per minute
    windowMs: parseInt(process.env.USER_RATE_LIMIT_WINDOW || "60000"),
  },
  
  // Auth
  apiKeys: new Map<string, UserConfig>(), // Loaded from DB/env
};

interface UserConfig {
  id: string;
  name: string;
  tier: "free" | "pro" | "enterprise";
  rateLimit: number; // Requests per minute
  polymarketAuth?: {
    apiKey: string;
    apiSecret: string;
    passphrase: string;
  };
}

// ============ Initialize Services ============

const logger = new Logger("polymarket-hosted");
const globalCache = new Cache(config.cache);
const globalRateLimiter = new RateLimiter(config.rateLimit);
const userRateLimiters = new Map<string, RateLimiter>();

// Shared clients (for public endpoints)
const gammaClient = new GammaClient(config.gamma, globalCache, globalRateLimiter, logger);
const clobClient = new ClobClient(config.clob, undefined, globalCache, globalRateLimiter, logger);
const dataClient = new DataClient(config.data, undefined, globalCache, globalRateLimiter, logger);

// ============ User Management ============

function loadApiKeys(): void {
  // Load from environment (for simple setup)
  // In production, load from database
  const keys = process.env.API_KEYS?.split(",") || [];
  
  for (const key of keys) {
    const [apiKey, userId, tier] = key.split(":");
    if (apiKey && userId) {
      config.apiKeys.set(apiKey, {
        id: userId,
        name: userId,
        tier: (tier as UserConfig["tier"]) || "free",
        rateLimit: tier === "enterprise" ? 1000 : tier === "pro" ? 300 : 100,
      });
    }
  }
  
  // Demo key for testing
  if (process.env.NODE_ENV !== "production") {
    config.apiKeys.set("demo-key", {
      id: "demo",
      name: "Demo User",
      tier: "free",
      rateLimit: 100,
    });
  }
  
  logger.info("Loaded API keys", { count: config.apiKeys.size });
}

function authenticateRequest(req: http.IncomingMessage): UserConfig | null {
  const authHeader = req.headers.authorization;
  
  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }
  
  const apiKey = authHeader.slice(7);
  return config.apiKeys.get(apiKey) || null;
}

function getUserRateLimiter(userId: string, limit: number): RateLimiter {
  let limiter = userRateLimiters.get(userId);
  
  if (!limiter) {
    limiter = new RateLimiter({
      maxRequests: limit,
      windowMs: config.userRateLimit.windowMs,
    });
    userRateLimiters.set(userId, limiter);
  }
  
  return limiter;
}

// ============ Request Handlers ============

interface MCPRequest {
  jsonrpc: "2.0";
  id: string | number;
  method: string;
  params?: Record<string, unknown>;
}

interface MCPResponse {
  jsonrpc: "2.0";
  id: string | number;
  result?: unknown;
  error?: {
    code: number;
    message: string;
    data?: unknown;
  };
}

async function handleMCPRequest(
  request: MCPRequest,
  user: UserConfig
): Promise<MCPResponse> {
  const { id, method, params } = request;

  try {
    let result: unknown;

    switch (method) {
      case "initialize":
        result = {
          protocolVersion: "2024-11-05",
          serverInfo: {
            name: "polymarket-mcp-hosted",
            version: "2.0.0",
          },
          capabilities: {
            tools: {},
            resources: {},
          },
        };
        break;

      case "tools/list":
        result = { tools: TOOLS };
        break;

      case "tools/call":
        const toolName = (params as any)?.name;
        const toolArgs = (params as any)?.arguments || {};
        result = await executeToolCall(toolName, toolArgs, user);
        break;

      case "resources/list":
        result = { resources: RESOURCES };
        break;

      case "resources/read":
        const uri = (params as any)?.uri;
        result = await readResource(uri);
        break;

      default:
        return {
          jsonrpc: "2.0",
          id,
          error: {
            code: -32601,
            message: `Method not found: ${method}`,
          },
        };
    }

    return { jsonrpc: "2.0", id, result };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    const code = error instanceof PolymarketError ? -32000 : -32603;

    return {
      jsonrpc: "2.0",
      id,
      error: { code, message },
    };
  }
}

async function executeToolCall(
  name: string,
  args: Record<string, unknown>,
  user: UserConfig
): Promise<unknown> {
  // Log usage for billing
  logger.info("Tool call", { 
    user: user.id, 
    tool: name, 
    tier: user.tier 
  });

  // Route to appropriate handler (same as stdio version)
  // ... (tool routing logic from index.ts)
  
  // For brevity, just showing a few examples
  switch (name) {
    case "polymarket_get_markets":
      return gammaClient.getMarkets(args as any);
    
    case "polymarket_get_market":
      return gammaClient.getMarket(args.market_id as string);
    
    case "polymarket_get_orderbook":
      return clobClient.getOrderbook(args.token_id as string);
    
    case "polymarket_get_price":
      return clobClient.getPrice(
        args.token_id as string,
        args.side as "BUY" | "SELL",
        args.size as number
      );
    
    case "polymarket_health_check":
      return {
        gamma: await gammaClient.healthCheck(),
        clob: await clobClient.healthCheck(),
        timestamp: new Date().toISOString(),
      };
    
    default:
      throw new PolymarketError(`Unknown tool: ${name}`, "UNKNOWN_TOOL");
  }
}

async function readResource(uri: string): Promise<unknown> {
  // Resource reading logic
  return { uri, content: "Resource content" };
}

// ============ HTTP Server ============

const server = http.createServer(async (req, res) => {
  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url || "/", `http://${req.headers.host}`);

  // Health check endpoint
  if (url.pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "healthy", timestamp: new Date().toISOString() }));
    return;
  }

  // Metrics endpoint
  if (url.pathname === "/metrics") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      cache: globalCache.getStats(),
      users: config.apiKeys.size,
      uptime: process.uptime(),
    }));
    return;
  }

  // MCP endpoint
  if (url.pathname === "/mcp" && req.method === "POST") {
    // Authenticate
    const user = authenticateRequest(req);
    if (!user) {
      res.writeHead(401, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Unauthorized. Provide Bearer token." }));
      return;
    }

    // Rate limit per user
    const userLimiter = getUserRateLimiter(user.id, user.rateLimit);
    if (!userLimiter.canAcquire(user.id)) {
      res.writeHead(429, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ 
        error: "Rate limit exceeded",
        retryAfter: userLimiter.getWaitTime(user.id),
      }));
      return;
    }
    await userLimiter.acquire(user.id);

    // Parse request
    let body = "";
    for await (const chunk of req) {
      body += chunk;
    }

    try {
      const request = JSON.parse(body) as MCPRequest;
      const response = await handleMCPRequest(request, user);
      
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(response));
    } catch (error) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Invalid JSON" }));
    }
    return;
  }

  // SSE endpoint for streaming (optional)
  if (url.pathname === "/mcp/stream") {
    const user = authenticateRequest(req);
    if (!user) {
      res.writeHead(401);
      res.end("Unauthorized");
      return;
    }

    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
    });

    // Keep connection alive
    const keepAlive = setInterval(() => {
      res.write(": keepalive\n\n");
    }, 30000);

    req.on("close", () => {
      clearInterval(keepAlive);
    });

    return;
  }

  // 404 for everything else
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

// ============ Start Server ============

export function startServer(): void {
  loadApiKeys();
  
  server.listen(config.port, config.host, () => {
    logger.info("Polymarket MCP Server started", {
      host: config.host,
      port: config.port,
      mode: "hosted",
    });
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║         Polymarket MCP Server (Hosted Mode)               ║
╠═══════════════════════════════════════════════════════════╣
║  Endpoint:  http://${config.host}:${config.port}/mcp                       ║
║  Health:    http://${config.host}:${config.port}/health                    ║
║  Metrics:   http://${config.host}:${config.port}/metrics                   ║
╠═══════════════════════════════════════════════════════════╣
║  Users connect with:                                      ║
║  Authorization: Bearer <api-key>                          ║
╚═══════════════════════════════════════════════════════════╝
    `);
  });
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  startServer();
}
