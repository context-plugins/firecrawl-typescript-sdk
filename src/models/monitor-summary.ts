import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type MonitorSummary = {
  totalPages?: number;
  same?: number;
  changed?: number;
  new?: number;
  removed?: number;
  error?: number;
};

export const monitorSummarySchema: Schema<MonitorSummary> = s.object<MonitorSummary>({
  totalPages: s.optional(s.int()),
  same: s.optional(s.int()),
  changed: s.optional(s.int()),
  new: s.optional(s.int()),
  removed: s.optional(s.int()),
  error: s.optional(s.int()),
});
