import { BaseClient } from "./base.js";

export class StripeClient extends BaseClient {
  async createPaymentIntent(amount: number, currency = 'usd'): Promise<any> {
    return this.request('/payment_intents', { method: 'POST', body: this.toFormData({ amount, currency }) });
  }
  async getPaymentIntent(id: string): Promise<any> {
    return this.request(`/payment_intents/${id}`);
  }
  async createCustomer(email: string, name?: string): Promise<any> {
    return this.request('/customers', { method: 'POST', body: this.toFormData({ email, ...(name && { name }) }) });
  }
  async getCustomer(id: string): Promise<any> {
    return this.request(`/customers/${id}`);
  }
  async listCustomers(limit = 10): Promise<any> {
    return this.request(`/customers?limit=${limit}`);
  }
  async createSubscription(customerId: string, priceId: string): Promise<any> {
    return this.request('/subscriptions', { method: 'POST', body: this.toFormData({ customer: customerId, 'items[0][price]': priceId }) });
  }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.request('/balance'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
