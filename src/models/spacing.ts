import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Spacing = {
  baseUnit?: number;
  borderRadius?: string;
  padding?: Record<string, unknown>;
  margins?: Record<string, unknown>;
};

export const spacingSchema: Schema<Spacing> = s.object<Spacing>({
  baseUnit: s.optional(s.number()),
  borderRadius: s.optional(s.string()),
  padding: s.optional(s.record(s.string(), s.unknown())),
  margins: s.optional(s.record(s.string(), s.unknown())),
});
