import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCancelledSchema, type StatusCancelled } from "./status-cancelled.js";

export type BatchScrapeResponse = {
  status?: StatusCancelled;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchScrapeResponseSchema: Schema<BatchScrapeResponse> = s.object<BatchScrapeResponse>(
  {
    status: s.optional(s.lazy(() => statusCancelledSchema)),
  },
  { additionalProperties: s.json() },
);
