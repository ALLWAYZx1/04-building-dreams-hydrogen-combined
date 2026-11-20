import type {CacheInstance} from '@shopify/hydrogen';

/**
 * In-process key-value cache for hosts without the Web Cache API
 * (the Vercel Node runtime has no `caches` global; Oxygen/workerd
 * does, and server.ts prefers it there). The 2026.10 CacheInstance
 * contract accepts a key-value store with get/set/delete; entries
 * honor the ttl (seconds) Hydrogen passes on set. State lives at
 * module scope, so it persists across invocations of the same
 * function instance — the same semantics the classic Vercel handler
 * got from its module-level InMemoryCache.
 */
const store = new Map<string, {value: unknown; expiresAt: number}>();

export const inMemoryCache: CacheInstance = {
  get(key: string) {
    const entry = store.get(key);
    if (!entry) return undefined;
    if (entry.expiresAt <= Date.now()) {
      store.delete(key);
      return undefined;
    }
    return entry.value;
  },
  set(key: string, value: unknown, options?: {ttl?: number}) {
    const ttlSeconds = options?.ttl ?? 60;
    store.set(key, {value, expiresAt: Date.now() + ttlSeconds * 1000});
  },
  delete(key: string) {
    store.delete(key);
  },
};
