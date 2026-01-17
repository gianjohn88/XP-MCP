export class BaseClient {
  protected token: string;
  protected baseUrl = 'https://api.linkedin.com/v2';

  constructor(token: string) { this.token = token; }

  protected async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: { 'Authorization': `Bearer ${this.token}`, 'Content-Type': 'application/json', ...options.headers },
    });
    if (!response.ok) throw new Error(`LinkedIn API Error: ${response.status}`);
    return response.json();
  }
}
