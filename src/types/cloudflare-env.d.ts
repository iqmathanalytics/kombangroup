declare global {
  interface CloudflareEnv {
    CALENDAR_KV?: {
      get(key: string, type: "json"): Promise<unknown>;
      put(key: string, value: string): Promise<void>;
    };
    ADMIN_PASSWORD?: string;
    ADMIN_SESSION_SECRET?: string;
  }
}

export {};
