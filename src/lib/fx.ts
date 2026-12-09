import { getRequestContext } from "@/lib/request-context";

export const PRICING_FX_KEY = "pricing-fx-rates";
const FX_TTL_MS = 12 * 60 * 60 * 1000;
const FX_BASE = "USD";
/** Never let a slow rate provider hold a page or API request open. */
const FX_FETCH_TIMEOUT_MS = 2500;
const KV_TIMEOUT_MS = 2000;

type Kv = {
  get(key: string, type: "json"): Promise<unknown>;
  put(key: string, value: string): Promise<void>;
};

export type FxCachePayload = {
  base: string;
  rates: Record<string, number>;
  fetchedAt: number;
};

/** In-memory FX cache for `next dev` / when KV unavailable. */
let memoryFx: FxCachePayload | null = null;
/** One live refresh at a time so a burst of visitors does not stampede the rate API. */
let inflightRates: Promise<FxCachePayload | null> | null = null;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(null), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      () => {
        clearTimeout(timer);
        resolve(null);
      },
    );
  });
}

async function getKv(): Promise<Kv | null> {
  const context = await getRequestContext();
  return (context?.env.CALENDAR_KV as Kv | undefined) ?? null;
}

function isFresh(payload: FxCachePayload, now = Date.now()) {
  return now - payload.fetchedAt < FX_TTL_MS && Boolean(payload.rates[FX_BASE]);
}

async function fetchLiveRates(): Promise<FxCachePayload | null> {
  try {
    const response = await fetch(
      `https://open.er-api.com/v6/latest/${FX_BASE}`,
      { cache: "no-store", signal: AbortSignal.timeout(FX_FETCH_TIMEOUT_MS) },
    );
    if (!response.ok) return null;
    const data = (await response.json()) as {
      result?: string;
      base_code?: string;
      rates?: Record<string, number>;
    };
    if (data.result !== "success" || !data.rates) return null;
    return {
      base: data.base_code ?? FX_BASE,
      rates: data.rates,
      fetchedAt: Date.now(),
    };
  } catch {
    return null;
  }
}

async function readCached(): Promise<FxCachePayload | null> {
  const kv = await getKv();
  if (kv) {
    const raw = await withTimeout(kv.get(PRICING_FX_KEY, "json"), KV_TIMEOUT_MS);
    if (raw && typeof raw === "object") {
      const payload = raw as FxCachePayload;
      if (payload.rates && typeof payload.fetchedAt === "number") return payload;
    }
    return null;
  }
  return memoryFx ? structuredClone(memoryFx) : null;
}

async function writeCached(payload: FxCachePayload): Promise<void> {
  const kv = await getKv();
  if (kv) {
    await kv.put(PRICING_FX_KEY, JSON.stringify(payload));
    return;
  }
  memoryFx = structuredClone(payload);
}

/** Returns USD-based rate map (1 USD = rates[currency]). */
export async function getUsdRates(): Promise<FxCachePayload | null> {
  const cached = await readCached();
  if (cached && isFresh(cached)) {
    memoryFx = cached;
    return cached;
  }

  if (!inflightRates) {
    inflightRates = fetchLiveRates().finally(() => {
      inflightRates = null;
    });
  }
  const live = await inflightRates;
  if (live) {
    memoryFx = live;
    await withTimeout(writeCached(live), KV_TIMEOUT_MS);
    return live;
  }

  // Stale cache better than a hung page
  return cached ?? memoryFx;
}

/**
 * Convert amount from one currency to another using USD cross rates.
 * Returns null if rates unavailable or currency missing.
 */
export async function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
): Promise<number | null> {
  const from = fromCurrency.toUpperCase();
  const to = toCurrency.toUpperCase();
  if (!Number.isFinite(amount)) return null;
  if (from === to) return amount;

  const payload = await getUsdRates();
  if (!payload) return null;

  const rates = payload.rates;
  const fromRate = from === FX_BASE ? 1 : rates[from];
  const toRate = to === FX_BASE ? 1 : rates[to];
  if (!fromRate || !toRate) return null;

  // amount_in_usd = amount / fromRate; result = amount_in_usd * toRate
  return (amount / fromRate) * toRate;
}
