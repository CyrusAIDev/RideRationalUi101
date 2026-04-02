/** Shared API contract types — extend as backend shapes are finalized. */

export type CategorySlug =
  | "sports-car"
  | "performance-sedan"
  | "hot-hatch"
  | "luxury-suv"
  | "rugged-luxury"
  | "premium-gt";

export interface HealthResponse {
  status: "ok";
  mode: "mock" | "live";
}

export class ApiHttpError extends Error {
  readonly status: number;
  readonly body: string;

  constructor(status: number, body: string) {
    super(`API error ${status}`);
    this.name = "ApiHttpError";
    this.status = status;
    this.body = body;
  }
}
