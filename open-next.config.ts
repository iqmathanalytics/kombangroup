// OpenNext Cloudflare config — SSG-first caching to avoid Worker CPU 1102s.
// See https://opennext.js.org/cloudflare/caching
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  // Prerendered routes served from Workers Static Assets (read-only).
  // No R2/KV required; revalidation is not supported with this cache.
  incrementalCache: staticAssetsIncrementalCache,
  // Skip loading the full Next server JS when the cache can answer.
  enableCacheInterception: true,
});
