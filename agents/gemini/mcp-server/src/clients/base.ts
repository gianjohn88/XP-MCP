export class BaseClient {
  protected apiKey: string;
  protected baseUrl = 'https://generativelanguage.googleapis.com/v1beta';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  protected async request<T>(options: {
    method: 'GET' | 'POST';
    path: string;
    body?: unknown;
  }): Promise<T> {
    const { method, path, body } = options;
    const url = `${this.baseUrl}${path}?key=${this.apiKey}`;

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(`Gemini API Error ${response.status}: ${JSON.stringify(error)}`);
    }

    return response.json();
  }
}
