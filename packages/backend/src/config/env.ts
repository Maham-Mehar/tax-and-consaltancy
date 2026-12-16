function requireEnv(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

/** Server-only configuration. Import only from `@/server/*` or API routes. */
export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  appUrl: process.env.ACCUTAX_APP_URL ?? "http://localhost:3000",
  databaseUrl: process.env.ACCUTAX_DATABASE_URL,
  authSecret: process.env.AUTH_SECRET,
} as const;

export function assertServerEnvForProduction() {
  if (env.nodeEnv === "production") {
    requireEnv("ACCUTAX_DATABASE_URL");
    requireEnv("AUTH_SECRET");
  }
}