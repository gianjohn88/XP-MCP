import { BaseClient } from "./base.js";

export class SlackClient extends BaseClient {
  async postMessage(channel: string, text: string): Promise<any> { return this.request('chat.postMessage', { channel, text }); }
  async getChannel(channel: string): Promise<any> { return this.request('conversations.info', { channel }); }
  async listChannels(limit = 100): Promise<any> { return this.request('conversations.list', { limit }); }
  async getUser(user: string): Promise<any> { return this.request('users.info', { user }); }
  async listUsers(limit = 100): Promise<any> { return this.request('users.list', { limit }); }
  async getMessages(channel: string, limit = 100): Promise<any> { return this.request('conversations.history', { channel, limit }); }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.request('auth.test'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
