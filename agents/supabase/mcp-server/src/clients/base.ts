export class BaseClient {
  protected apiKey: string;
  protected baseUrl: string;

  constructor(projectRef: string, apiKey: string) {
    this.apiKey = apiKey;
    this.baseUrl = `https://${projectRef}.supabase.co`;
  }

  protected async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: { 'apikey': this.apiKey, 'Authorization': `Bearer ${this.apiKey}`, 'Content-Type': 'application/json', ...options.headers },
    });
    if (!response.ok) throw new Error(`Supabase API Error: ${response.status}`);
    return response.json();
  }
}
