export class BaseClient {
  protected botToken: string;
  protected baseUrl = 'https://discord.com/api/v10';

  constructor(botToken: string) { this.botToken = botToken; }

  protected async request<T>(options: { method: 'GET' | 'POST' | 'DELETE' | 'PATCH'; path: string; body?: unknown }): Promise<T> {
    const { method, path, body } = options;
    const response = await fetch(`${this.baseUrl}${path}`, {
      method,
      headers: { 'Authorization': `Bot ${this.botToken}`, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) throw new Error(`Discord API Error ${response.status}`);
    return response.json();
  }
}
