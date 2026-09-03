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
  totalPages: s.optional(s.number()),
  same: s.optional(s.number()),
  changed: s.optional(s.number()),
  new: s.optional(s.number()),
  removed: s.optional(s.number()),
  error: s.optional(s.number()),
});
