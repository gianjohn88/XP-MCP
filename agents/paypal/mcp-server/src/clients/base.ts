export class BaseClient {
  protected clientId: string;
  protected clientSecret: string;
  protected baseUrl: string;
  protected accessToken?: string;

  constructor(clientId: string, clientSecret: string, sandbox = true) {
    this.clientId = clientId;
    this.clientSecret = clientSecret;
    this.baseUrl = sandbox ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com';
  }

  protected async getAccessToken(): Promise<string> {
    if (this.accessToken) return this.accessToken;
    const response = await fetch(`${this.baseUrl}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64')}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials',
    });
    const data = await response.json();
    this.accessToken = data.access_token;
    return this.accessToken!;
  }

  protected async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = await this.getAccessToken();
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json', ...options.headers },
    });
    if (!response.ok) throw new Error(`PayPal API Error: ${response.status}`);
    return response.json();
  }
}
