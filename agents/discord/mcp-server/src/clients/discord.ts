import { BaseClient } from "./base.js";

export class DiscordClient extends BaseClient {
  async sendMessage(channelId: string, content: string): Promise<any> { return this.request({ method: 'POST', path: `/channels/${channelId}/messages`, body: { content } }); }
  async getChannel(channelId: string): Promise<any> { return this.request({ method: 'GET', path: `/channels/${channelId}` }); }
  async getGuild(guildId: string): Promise<any> { return this.request({ method: 'GET', path: `/guilds/${guildId}` }); }
  async getUser(userId: string): Promise<any> { return this.request({ method: 'GET', path: `/users/${userId}` }); }
  async getMessages(channelId: string, limit = 50): Promise<any> { return this.request({ method: 'GET', path: `/channels/${channelId}/messages?limit=${limit}` }); }
  async deleteMessage(channelId: string, messageId: string): Promise<any> { return this.request({ method: 'DELETE', path: `/channels/${channelId}/messages/${messageId}` }); }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.request({ method: 'GET', path: '/users/@me' }); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
