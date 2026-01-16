/**
 * Base HTTP Client for Solscan API
 */

export interface ClientConfig {
  baseUrl: string;
  apiKey?: string;
  timeout: number;
}

export interface RequestOptions {
  method?: "GET" | "POST";
  path: string;
  params?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
  retries?: number;
}

const DEFAULT_RETRIES = 3;
const RETRY_DELAY_MS = 1000;

export class BaseClient {
  constructor(protected config: ClientConfig) {}

  protected async request<T>(options: RequestOptions): Promise<T> {
    const {
      method = "GET",
      path,
      params,
      body,
      retries = DEFAULT_RETRIES,
    } = options;

    const url = this.buildUrl(path, params);
    let lastError: Error | undefined;

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const response = await this.executeRequest(url, method, body);
        return response as T;
      } catch (error) {
        lastError = error as Error;

        // Don't retry on auth errors
        if ((error as any).status === 401) throw error;
        if ((error as any).status === 404) throw error;

        // Rate limit - wait and retry
        if ((error as any).status === 429) {
          const retryAfter = (error as any).retryAfter || 60;
          await this.sleep(retryAfter * 1000);
          continue;
        }

        // Exponential backoff
        if (attempt < retries) {
          const delay = RETRY_DELAY_MS * Math.pow(2, attempt);
          await this.sleep(delay);
        }
      }
    }

    throw lastError || new Error("Request failed");
  }

  private async executeRequest(
    url: string,
    method: string,
    body?: unknown
  ): Promise<unknown> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "Accept": "application/json",
    };

    // Add API key if configured
    if (this.config.apiKey) {
      headers["token"] = this.config.apiKey;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.config.timeout);

    try {
      const response = await fetch(url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const data = await response.json();

      if (!response.ok) {
        const error = new Error(data.message || `HTTP ${response.status}`);
        (error as any).status = response.status;
        (error as any).data = data;
        
        if (response.status === 429) {
          (error as any).retryAfter = parseInt(
            response.headers.get("Retry-After") || "60"
          );
        }
        
        throw error;
      }

      return data;
    } catch (error) {
      clearTimeout(timeoutId);
      
      if ((error as Error).name === "AbortError") {
        const timeoutError = new Error(`Request timeout: ${url}`);
        (timeoutError as any).status = 408;
        throw timeoutError;
      }
      
      throw error;
    }
  }

  protected buildUrl(
    path: string,
    params?: Record<string, string | number | boolean | undefined>
  ): string {
    const url = new URL(path, this.config.baseUrl);

    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) {
          url.searchParams.set(key, String(value));
        }
      }
    }

    return url.toString();
  }

  protected sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
