/**
 * Base HTTP Client
 * 
 * Production features:
 * - Automatic retries with exponential backoff
 * - Request timeout handling
 * - Response validation
 * - Error normalization
 */

import { Cache, cacheKey } from "./cache.js";
import { RateLimiter } from "./rate-limiter.js";
import { Logger } from "./logger.js";
import { 
  PolymarketError, 
  RateLimitError, 
  TimeoutError,
  AuthenticationError,
  NotFoundError,
} from "./errors.js";
import crypto from "crypto";

export interface ClientConfig {
  baseUrl: string;
  timeout: number;
}

export interface AuthConfig {
  apiKey?: string;
  apiSecret?: string;
  passphrase?: string;
}

export interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  params?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
  auth?: boolean;
  cache?: boolean;
  cacheTtl?: number;
  retries?: number;
}

const DEFAULT_RETRIES = 3;
const RETRY_DELAY_MS = 1000;
const MAX_RETRY_DELAY_MS = 10000;

export class BaseClient {
  protected logger: Logger;

  constructor(
    protected config: ClientConfig,
    protected auth: AuthConfig | undefined,
    protected cache: Cache,
    protected rateLimiter: RateLimiter,
    logger: Logger,
    protected serviceName: string
  ) {
    this.logger = logger.child(serviceName);
  }

  /**
   * Make an HTTP request with all production features
   */
  protected async request<T>(options: RequestOptions): Promise<T> {
    const {
      method = "GET",
      path,
      params,
      body,
      auth = false,
      cache: useCache = method === "GET",
      cacheTtl,
      retries = DEFAULT_RETRIES,
    } = options;

    // Build URL
    const url = this.buildUrl(path, params);
    const cacheKeyStr = cacheKey(this.serviceName, method, url, JSON.stringify(body));

    // Check cache for GET requests
    if (useCache && method === "GET") {
      const cached = this.cache.get<T>(cacheKeyStr);
      if (cached !== undefined) {
        this.logger.debug("Cache hit", { path });
        return cached;
      }
    }

    // Acquire rate limit token
    await this.rateLimiter.acquire(this.serviceName);

    // Execute with retries
    let lastError: Error | undefined;
    
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const result = await this.executeRequest<T>(url, method, body, auth);
        
        // Cache successful GET responses
        if (useCache && method === "GET") {
          this.cache.set(cacheKeyStr, result, cacheTtl);
        }

        return result;
      } catch (error) {
        lastError = error as Error;

        // Don't retry certain errors
        if (error instanceof AuthenticationError) throw error;
        if (error instanceof NotFoundError) throw error;
        if (error instanceof RateLimitError) {
          // Wait for rate limit to reset
          await this.sleep(error.retryAfter);
          continue;
        }

        // Exponential backoff for retryable errors
        if (attempt < retries) {
          const delay = Math.min(
            RETRY_DELAY_MS * Math.pow(2, attempt),
            MAX_RETRY_DELAY_MS
          );
          this.logger.warn("Request failed, retrying", {
            path,
            attempt: attempt + 1,
            delay,
            error: lastError.message,
          });
          await this.sleep(delay);
        }
      }
    }

    throw lastError || new PolymarketError("Request failed", "REQUEST_FAILED");
  }

  /**
   * Execute a single HTTP request
   */
  private async executeRequest<T>(
    url: string,
    method: string,
    body: unknown,
    auth: boolean
  ): Promise<T> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "Accept": "application/json",
    };

    // Add authentication headers if required
    if (auth) {
      if (!this.auth?.apiKey || !this.auth?.apiSecret) {
        throw new AuthenticationError("API credentials not configured");
      }
      Object.assign(headers, this.getAuthHeaders(method, url, body));
    }

    // Create abort controller for timeout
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

      // Handle response
      return await this.handleResponse<T>(response);
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof Error && error.name === "AbortError") {
        throw new TimeoutError(url, this.config.timeout);
      }

      throw error;
    }
  }

  /**
   * Handle HTTP response
   */
  private async handleResponse<T>(response: Response): Promise<T> {
    let body: unknown;
    
    try {
      const text = await response.text();
      body = text ? JSON.parse(text) : null;
    } catch {
      body = null;
    }

    if (!response.ok) {
      // Handle specific error codes
      if (response.status === 401) {
        throw new AuthenticationError();
      }
      if (response.status === 404) {
        throw new NotFoundError("Resource", response.url);
      }
      if (response.status === 429) {
        const retryAfter = parseInt(response.headers.get("Retry-After") || "60") * 1000;
        throw new RateLimitError(retryAfter);
      }

      throw PolymarketError.fromResponse(response, body);
    }

    return body as T;
  }

  /**
   * Generate authentication headers
   */
  private getAuthHeaders(
    method: string,
    url: string,
    body: unknown
  ): Record<string, string> {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const nonce = crypto.randomUUID();
    
    // Parse path from URL
    const urlObj = new URL(url);
    const path = urlObj.pathname + urlObj.search;
    
    // Create signature message
    const bodyStr = body ? JSON.stringify(body) : "";
    const message = timestamp + method + path + bodyStr;
    
    // Sign with HMAC-SHA256
    const signature = crypto
      .createHmac("sha256", this.auth!.apiSecret!)
      .update(message)
      .digest("hex");

    return {
      "POLY-API-KEY": this.auth!.apiKey!,
      "POLY-SIGNATURE": signature,
      "POLY-TIMESTAMP": timestamp,
      "POLY-NONCE": nonce,
      "POLY-PASSPHRASE": this.auth!.passphrase || "",
    };
  }

  /**
   * Build URL with query parameters
   */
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

  /**
   * Sleep for a given duration
   */
  protected sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Health check
   */
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.request({ path: "/", cache: false, retries: 0 });
      return { status: "healthy", latency: Date.now() - start };
    } catch {
      return { status: "unhealthy", latency: Date.now() - start };
    }
  }
}
