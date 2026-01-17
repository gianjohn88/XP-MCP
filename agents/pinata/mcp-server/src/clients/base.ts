export class BaseClient {
  protected jwt: string;
  protected baseUrl = 'https://api.pinata.cloud';

  constructor(jwt: string) { this.jwt = jwt; }

  protected async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: { 'Authorization': `Bearer ${this.jwt}`, 'Content-Type': 'application/json', ...options.headers },
    });
    if (!response.ok) throw new Error(`Pinata API Error: ${response.status}`);
    return response.json();
  }
}
