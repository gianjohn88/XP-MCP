import { BaseClient } from "./base.js";
import { createHash } from 'crypto';

export class MailchimpClient extends BaseClient {
  async getLists(): Promise<any> { return this.request('/lists'); }
  async getListMembers(listId: string, count = 10): Promise<any> { return this.request(`/lists/${listId}/members?count=${count}`); }
  async addMember(listId: string, email: string, status = 'subscribed'): Promise<any> {
    return this.request(`/lists/${listId}/members`, { method: 'POST', body: JSON.stringify({ email_address: email, status }) });
  }
  async updateMember(listId: string, email: string, data: Record<string, unknown>): Promise<any> {
    const hash = createHash('md5').update(email.toLowerCase()).digest('hex');
    return this.request(`/lists/${listId}/members/${hash}`, { method: 'PATCH', body: JSON.stringify(data) });
  }
  async getCampaigns(count = 10): Promise<any> { return this.request(`/campaigns?count=${count}`); }
  async createCampaign(listId: string, subject: string, fromName: string, replyTo: string): Promise<any> {
    return this.request('/campaigns', {
      method: 'POST',
      body: JSON.stringify({ type: 'regular', recipients: { list_id: listId }, settings: { subject_line: subject, from_name: fromName, reply_to: replyTo } }),
    });
  }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.request('/ping'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
