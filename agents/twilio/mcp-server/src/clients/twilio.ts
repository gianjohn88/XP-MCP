import { BaseClient } from "./base.js";

export class TwilioClient extends BaseClient {
  async sendSms(to: string, from: string, body: string): Promise<any> {
    return this.request('/Messages.json', { method: 'POST', body: this.toFormData({ To: to, From: from, Body: body }) });
  }
  async getMessage(sid: string): Promise<any> {
    return this.request(`/Messages/${sid}.json`);
  }
  async listMessages(limit = 20): Promise<any> {
    return this.request(`/Messages.json?PageSize=${limit}`);
  }
  async makeCall(to: string, from: string, twiml: string): Promise<any> {
    return this.request('/Calls.json', { method: 'POST', body: this.toFormData({ To: to, From: from, Twiml: twiml }) });
  }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.request('.json'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
