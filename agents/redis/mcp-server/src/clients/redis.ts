import { BaseClient } from "./base.js";

export class RedisClient extends BaseClient {
  async get(key: string): Promise<string | null> { await this.connect(); return this.client.get(key); }
  async set(key: string, value: string, ttl?: number): Promise<string | null> {
    await this.connect();
    if (ttl) return this.client.setEx(key, ttl, value);
    return this.client.set(key, value);
  }
  async del(key: string): Promise<number> { await this.connect(); return this.client.del(key); }
  async hGet(key: string, field: string): Promise<string | undefined> { await this.connect(); return this.client.hGet(key, field); }
  async hSet(key: string, field: string, value: string): Promise<number> { await this.connect(); return this.client.hSet(key, field, value); }
  async hGetAll(key: string): Promise<Record<string, string>> { await this.connect(); return this.client.hGetAll(key); }
  async lPush(key: string, value: string): Promise<number> { await this.connect(); return this.client.lPush(key, value); }
  async lRange(key: string, start: number, stop: number): Promise<string[]> { await this.connect(); return this.client.lRange(key, start, stop); }
  async keys(pattern: string): Promise<string[]> { await this.connect(); return this.client.keys(pattern); }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.connect(); await this.client.ping(); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
