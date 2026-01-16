/**
 * In-Memory Cache with TTL
 * 
 * Production features:
 * - TTL-based expiration
 * - LRU eviction when max size reached
 * - Cache statistics
 * - Key prefixing for namespacing
 */

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
  accessedAt: number;
}

interface CacheConfig {
  ttl: number;      // Default TTL in milliseconds
  maxSize: number;  // Maximum number of entries
}

interface CacheStats {
  hits: number;
  misses: number;
  size: number;
  evictions: number;
}

export class Cache {
  private store = new Map<string, CacheEntry<unknown>>();
  private stats: CacheStats = { hits: 0, misses: 0, size: 0, evictions: 0 };

  constructor(private config: CacheConfig) {}

  /**
   * Get a value from cache
   */
  get<T>(key: string): T | undefined {
    const entry = this.store.get(key);
    
    if (!entry) {
      this.stats.misses++;
      return undefined;
    }

    // Check if expired
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      this.stats.misses++;
      this.stats.size--;
      return undefined;
    }

    // Update access time for LRU
    entry.accessedAt = Date.now();
    this.stats.hits++;
    
    return entry.value as T;
  }

  /**
   * Set a value in cache
   */
  set<T>(key: string, value: T, ttl?: number): void {
    // Evict if at max size
    if (this.store.size >= this.config.maxSize && !this.store.has(key)) {
      this.evictLRU();
    }

    const entry: CacheEntry<T> = {
      value,
      expiresAt: Date.now() + (ttl || this.config.ttl),
      accessedAt: Date.now(),
    };

    if (!this.store.has(key)) {
      this.stats.size++;
    }
    
    this.store.set(key, entry);
  }

  /**
   * Delete a value from cache
   */
  delete(key: string): boolean {
    const existed = this.store.delete(key);
    if (existed) {
      this.stats.size--;
    }
    return existed;
  }

  /**
   * Clear all entries matching a prefix
   */
  clearPrefix(prefix: string): number {
    let count = 0;
    for (const key of this.store.keys()) {
      if (key.startsWith(prefix)) {
        this.store.delete(key);
        count++;
        this.stats.size--;
      }
    }
    return count;
  }

  /**
   * Clear all entries
   */
  clear(): void {
    this.store.clear();
    this.stats.size = 0;
  }

  /**
   * Get cache statistics
   */
  getStats(): CacheStats {
    return { ...this.stats };
  }

  /**
   * Get or set pattern - fetch from cache or compute
   */
  async getOrSet<T>(
    key: string,
    compute: () => Promise<T>,
    ttl?: number
  ): Promise<T> {
    const cached = this.get<T>(key);
    if (cached !== undefined) {
      return cached;
    }

    const value = await compute();
    this.set(key, value, ttl);
    return value;
  }

  /**
   * Evict least recently used entry
   */
  private evictLRU(): void {
    let oldestKey: string | undefined;
    let oldestTime = Infinity;

    for (const [key, entry] of this.store.entries()) {
      if (entry.accessedAt < oldestTime) {
        oldestTime = entry.accessedAt;
        oldestKey = key;
      }
    }

    if (oldestKey) {
      this.store.delete(oldestKey);
      this.stats.evictions++;
      this.stats.size--;
    }
  }

  /**
   * Clean up expired entries
   */
  cleanup(): number {
    const now = Date.now();
    let count = 0;

    for (const [key, entry] of this.store.entries()) {
      if (now > entry.expiresAt) {
        this.store.delete(key);
        count++;
        this.stats.size--;
      }
    }

    return count;
  }
}

/**
 * Create a cache key from components
 */
export function cacheKey(...parts: (string | number | boolean | undefined)[]): string {
  return parts.filter(p => p !== undefined).join(":");
}
