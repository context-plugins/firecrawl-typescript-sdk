import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The merchant the menu belongs to. */
export type Merchant = {
  /** The merchant name. */
  name: string;
  /** The merchant type (e.g. 'restaurant'). */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const merchantSchema: Schema<Merchant> = s.object<Merchant>(
  {
    name: s.string(),
    type: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
