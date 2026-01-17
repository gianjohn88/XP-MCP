export const TOOLS = [
  { name: "redis_get", description: "Get string value.", inputSchema: { type: "object", properties: { key: { type: "string" } }, required: ["key"] } },
  { name: "redis_set", description: "Set string value.", inputSchema: { type: "object", properties: { key: { type: "string" }, value: { type: "string" }, ttl: { type: "number" } }, required: ["key", "value"] } },
  { name: "redis_del", description: "Delete key.", inputSchema: { type: "object", properties: { key: { type: "string" } }, required: ["key"] } },
  { name: "redis_hget", description: "Get hash field.", inputSchema: { type: "object", properties: { key: { type: "string" }, field: { type: "string" } }, required: ["key", "field"] } },
  { name: "redis_hset", description: "Set hash field.", inputSchema: { type: "object", properties: { key: { type: "string" }, field: { type: "string" }, value: { type: "string" } }, required: ["key", "field", "value"] } },
  { name: "redis_hgetall", description: "Get all hash fields.", inputSchema: { type: "object", properties: { key: { type: "string" } }, required: ["key"] } },
  { name: "redis_lpush", description: "Push to list.", inputSchema: { type: "object", properties: { key: { type: "string" }, value: { type: "string" } }, required: ["key", "value"] } },
  { name: "redis_lrange", description: "Get list range.", inputSchema: { type: "object", properties: { key: { type: "string" }, start: { type: "number" }, stop: { type: "number" } }, required: ["key", "start", "stop"] } },
  { name: "redis_keys", description: "Get keys by pattern.", inputSchema: { type: "object", properties: { pattern: { type: "string" } }, required: ["pattern"] } },
  { name: "redis_health_check", description: "Check connection.", inputSchema: { type: "object", properties: {} } },
];
