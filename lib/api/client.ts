import { getApiMode, getPublicApiBaseUrl } from "@/lib/env";
import { ApiHttpError } from "@/lib/api/types";

/**
 * Typed JSON fetch for live mode only. In mock mode, use `@/lib/mock` data
 * and local state — do not pretend this hits a real server.
 */
export async function fetchApiJson<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  if (getApiMode() === "mock") {
    throw new Error(
      "fetchApiJson was called in mock mode. Use mock modules or TanStack Query with mock data instead.",
    );
  }

  const base = getPublicApiBaseUrl();
  if (!base) {
    throw new Error(
      "NEXT_PUBLIC_API_BASE_URL is required when NEXT_PUBLIC_API_MODE=live",
    );
  }

  const url = `${base.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
  const res = await fetch(url, {
    ...init,
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new ApiHttpError(res.status, text);
  }

  return res.json() as Promise<T>;
}
