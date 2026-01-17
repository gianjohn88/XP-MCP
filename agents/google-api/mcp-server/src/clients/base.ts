export class BaseClient {
  protected token: string;

  constructor(token: string) { this.token = token; }

  protected async request<T>(url: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(url, {
      ...options,
      headers: { 'Authorization': `Bearer ${this.token}`, 'Content-Type': 'application/json', ...options.headers },
    });
    if (!response.ok) throw new Error(`Google API Error: ${response.status}`);
    return response.json();
  }
}
