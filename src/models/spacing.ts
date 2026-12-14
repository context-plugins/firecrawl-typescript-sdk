import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Spacing and layout information. */
export type Spacing = {
  /** Base spacing unit in pixels. */
  baseUnit?: number;
  /** Default border radius. */
  borderRadius?: string;
  /** Padding values. */
  padding?: Record<string, unknown>;
  /** Margin values. */
  margins?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spacingSchema: Schema<Spacing> = s.object<Spacing>(
  {
    baseUnit: s.optional(s.int()),
    borderRadius: s.optional(s.string()),
    padding: s.optional(s.record(s.string(), s.unknown())),
    margins: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
