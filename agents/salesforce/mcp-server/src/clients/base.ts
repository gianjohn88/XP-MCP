export class BaseClient {
  protected token: string;
  protected instanceUrl: string;
  protected apiVersion = 'v59.0';

  constructor(instanceUrl: string, token: string) {
    this.instanceUrl = instanceUrl;
    this.token = token;
  }

  protected async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.instanceUrl}/services/data/${this.apiVersion}${endpoint}`, {
      ...options,
      headers: { 'Authorization': `Bearer ${this.token}`, 'Content-Type': 'application/json', ...options.headers },
    });
    if (!response.ok) throw new Error(`Salesforce API Error: ${response.status}`);
    return response.json();
  }
}
