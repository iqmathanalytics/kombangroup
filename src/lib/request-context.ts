import { getCloudflareContext } from "@opennextjs/cloudflare";

const CONTEXT_TIMEOUT_MS = 2000;

/** Bound the Cloudflare context lookup so a stuck binding cannot hold the page open. */
export async function getRequestContext() {
  try {
    return await Promise.race([
      getCloudflareContext({ async: true }),
      new Promise<null>((resolve) => {
        setTimeout(() => resolve(null), CONTEXT_TIMEOUT_MS);
      }),
    ]);
  } catch {
    return null;
  }
}
