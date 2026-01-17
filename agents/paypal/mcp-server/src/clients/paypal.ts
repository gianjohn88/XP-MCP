import { BaseClient } from "./base.js";

export class PayPalClient extends BaseClient {
  async createOrder(amount: string, currency = 'USD'): Promise<any> {
    return this.request('/v2/checkout/orders', {
      method: 'POST',
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [{ amount: { currency_code: currency, value: amount } }],
      }),
    });
  }
  async captureOrder(orderId: string): Promise<any> {
    return this.request(`/v2/checkout/orders/${orderId}/capture`, { method: 'POST' });
  }
  async getOrder(orderId: string): Promise<any> {
    return this.request(`/v2/checkout/orders/${orderId}`);
  }
  async createPayout(email: string, amount: string, currency = 'USD'): Promise<any> {
    return this.request('/v1/payments/payouts', {
      method: 'POST',
      body: JSON.stringify({
        sender_batch_header: { sender_batch_id: `batch_${Date.now()}`, email_subject: 'You have a payout!' },
        items: [{ recipient_type: 'EMAIL', amount: { value: amount, currency }, receiver: email }],
      }),
    });
  }
  async getPayout(payoutBatchId: string): Promise<any> {
    return this.request(`/v1/payments/payouts/${payoutBatchId}`);
  }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.getAccessToken(); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
