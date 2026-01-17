export class BaseClient {
  protected token: string;
  protected baseUrl = 'https://slack.com/api';

  constructor(token: string) { this.token = token; }

  protected async request<T>(method: string, params: Record<string, unknown> = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl}/${method}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${this.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await response.json();
    if (!data.ok) throw new Error(`Slack API Error: ${data.error}`);
    return data;
  }
}
