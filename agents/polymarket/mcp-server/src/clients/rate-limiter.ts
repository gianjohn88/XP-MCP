/**
 * Rate Limiter
 * 
 * Token bucket algorithm with:
 * - Per-endpoint limits
 * - Request queuing
 * - Backoff handling
 */

interface RateLimitConfig {
  maxRequests: number;  // Max requests per window
  windowMs: number;     // Window size in milliseconds
}

interface TokenBucket {
  tokens: number;
  lastRefill: number;
}

interface QueuedRequest {
  resolve: () => void;
  reject: (error: Error) => void;
  timestamp: number;
}

export class RateLimiter {
  private buckets = new Map<string, TokenBucket>();
  private queues = new Map<string, QueuedRequest[]>();
  private processing = new Set<string>();

  constructor(private config: RateLimitConfig) {}

  /**
   * Acquire a token for the given key
   * Returns immediately if token available, otherwise waits
   */
  async acquire(key: string = "default"): Promise<void> {
    // Refill tokens
    this.refill(key);

    const bucket = this.getBucket(key);

    // If tokens available, consume one
    if (bucket.tokens > 0) {
      bucket.tokens--;
      return;
    }

    // Otherwise, queue the request
    return this.enqueue(key);
  }

  /**
   * Check if a request can be made without waiting
   */
  canAcquire(key: string = "default"): boolean {
    this.refill(key);
    return this.getBucket(key).tokens > 0;
  }

  /**
   * Get remaining tokens for a key
   */
  getRemaining(key: string = "default"): number {
    this.refill(key);
    return this.getBucket(key).tokens;
  }

  /**
   * Get time until next token is available
   */
  getWaitTime(key: string = "default"): number {
    const bucket = this.getBucket(key);
    if (bucket.tokens > 0) return 0;

    const timeSinceRefill = Date.now() - bucket.lastRefill;
    const refillInterval = this.config.windowMs / this.config.maxRequests;
    
    return Math.max(0, refillInterval - timeSinceRefill);
  }

  /**
   * Reset rate limit for a key
   */
  reset(key: string = "default"): void {
    this.buckets.delete(key);
    
    // Resolve all queued requests
    const queue = this.queues.get(key);
    if (queue) {
      queue.forEach(req => req.resolve());
      this.queues.delete(key);
    }
  }

  /**
   * Get or create a bucket for a key
   */
  private getBucket(key: string): TokenBucket {
    let bucket = this.buckets.get(key);
    
    if (!bucket) {
      bucket = {
        tokens: this.config.maxRequests,
        lastRefill: Date.now(),
      };
      this.buckets.set(key, bucket);
    }

    return bucket;
  }

  /**
   * Refill tokens based on elapsed time
   */
  private refill(key: string): void {
    const bucket = this.getBucket(key);
    const now = Date.now();
    const elapsed = now - bucket.lastRefill;

    // Calculate tokens to add
    const tokensToAdd = Math.floor(
      (elapsed / this.config.windowMs) * this.config.maxRequests
    );

    if (tokensToAdd > 0) {
      bucket.tokens = Math.min(
        this.config.maxRequests,
        bucket.tokens + tokensToAdd
      );
      bucket.lastRefill = now;

      // Process queued requests
      this.processQueue(key);
    }
  }

  /**
   * Enqueue a request to wait for a token
   */
  private enqueue(key: string): Promise<void> {
    return new Promise((resolve, reject) => {
      let queue = this.queues.get(key);
      
      if (!queue) {
        queue = [];
        this.queues.set(key, queue);
      }

      queue.push({
        resolve,
        reject,
        timestamp: Date.now(),
      });

      // Start processing if not already
      if (!this.processing.has(key)) {
        this.startProcessing(key);
      }
    });
  }

  /**
   * Start processing the queue for a key
   */
  private startProcessing(key: string): void {
    this.processing.add(key);

    const process = () => {
      this.refill(key);
      const bucket = this.getBucket(key);
      const queue = this.queues.get(key);

      if (!queue || queue.length === 0) {
        this.processing.delete(key);
        return;
      }

      // Process as many requests as we have tokens
      while (bucket.tokens > 0 && queue.length > 0) {
        const request = queue.shift()!;
        bucket.tokens--;
        request.resolve();
      }

      // If more requests, schedule next processing
      if (queue.length > 0) {
        const waitTime = this.config.windowMs / this.config.maxRequests;
        setTimeout(process, waitTime);
      } else {
        this.processing.delete(key);
      }
    };

    process();
  }

  /**
   * Process queued requests when tokens become available
   */
  private processQueue(key: string): void {
    const bucket = this.getBucket(key);
    const queue = this.queues.get(key);

    if (!queue || queue.length === 0) return;

    while (bucket.tokens > 0 && queue.length > 0) {
      const request = queue.shift()!;
      bucket.tokens--;
      request.resolve();
    }
  }
}
