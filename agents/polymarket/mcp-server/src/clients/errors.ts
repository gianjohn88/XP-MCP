/**
 * Polymarket Error Classes
 */

export class PolymarketError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode?: number,
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = "PolymarketError";
  }

  static fromResponse(response: Response, body?: unknown): PolymarketError {
    const message = typeof body === "object" && body !== null && "message" in body
      ? String((body as Record<string, unknown>).message)
      : `HTTP ${response.status}: ${response.statusText}`;

    const code = typeof body === "object" && body !== null && "code" in body
      ? String((body as Record<string, unknown>).code)
      : `HTTP_${response.status}`;

    return new PolymarketError(message, code, response.status, body as Record<string, unknown>);
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      code: this.code,
      statusCode: this.statusCode,
      details: this.details,
    };
  }
}

export class RateLimitError extends PolymarketError {
  constructor(
    public retryAfter: number,
    message = "Rate limit exceeded"
  ) {
    super(message, "RATE_LIMIT", 429);
  }
}

export class AuthenticationError extends PolymarketError {
  constructor(message = "Authentication failed") {
    super(message, "AUTH_FAILED", 401);
  }
}

export class ValidationError extends PolymarketError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(message, "VALIDATION_ERROR", 400, details);
  }
}

export class NotFoundError extends PolymarketError {
  constructor(resource: string, id: string) {
    super(`${resource} not found: ${id}`, "NOT_FOUND", 404);
  }
}

export class TimeoutError extends PolymarketError {
  constructor(operation: string, timeout: number) {
    super(`Operation timed out after ${timeout}ms: ${operation}`, "TIMEOUT", 408);
  }
}
