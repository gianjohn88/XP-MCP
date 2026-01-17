export class BaseClient {
  protected clientId: string;
  protected baseUrl = 'https://api.soundcloud.com';

  constructor(clientId: string) { this.clientId = clientId; }

  protected async request<T>(endpoint: string): Promise<T> {
    const url = `${this.baseUrl}${endpoint}${endpoint.includes('?') ? '&' : '?'}client_id=${this.clientId}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`SoundCloud API Error: ${response.status}`);
    return response.json();
  }
}
