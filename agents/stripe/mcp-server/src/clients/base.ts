export class BaseClient {
  protected secretKey: string;
  protected baseUrl = 'https://api.stripe.com/v1';

  constructor(secretKey: string) { this.secretKey = secretKey; }

  protected async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: { 'Authorization': `Bearer ${this.secretKey}`, 'Content-Type': 'application/x-www-form-urlencoded', ...options.headers },
    });
    if (!response.ok) throw new Error(`Stripe API Error: ${response.status}`);
    return response.json();
  }

  protected toFormData(obj: Record<string, unknown>): string {
    return Object.entries(obj).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`).join('&');
  }
}
