export class BaseClient {
  protected apiKey: string;
  protected baseUrl: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    const dc = apiKey.split('-').pop() || 'us1';
    this.baseUrl = `https://${dc}.api.mailchimp.com/3.0`;
  }

  protected async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Authorization': `Basic ${Buffer.from(`anystring:${this.apiKey}`).toString('base64')}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    if (!response.ok) throw new Error(`Mailchimp API Error: ${response.status}`);
    return response.json();
  }
}
