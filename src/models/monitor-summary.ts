import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MonitorSummary = {
  totalPages?: number;
  same?: number;
  changed?: number;
  new?: number;
  removed?: number;
  error?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitorSummarySchema: Schema<MonitorSummary> = s.object<MonitorSummary>(
  {
    totalPages: s.optional(s.int()),
    same: s.optional(s.int()),
    changed: s.optional(s.int()),
    new: s.optional(s.int()),
    removed: s.optional(s.int()),
    error: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
