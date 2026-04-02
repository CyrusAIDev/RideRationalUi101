/**
 * Client-safe environment helpers. Never expose secrets via NEXT_PUBLIC_*.
 * Mock mode is the default until a real API is wired.
 */

export type ApiMode = "mock" | "live";

export function getApiMode(): ApiMode {
  const raw = process.env.NEXT_PUBLIC_API_MODE;
  return raw === "live" ? "live" : "mock";
}

export function isMockMode(): boolean {
  return getApiMode() === "mock";
}

export function getPublicApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
}
