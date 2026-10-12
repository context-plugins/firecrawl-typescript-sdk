import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** The availability of the item. */
export type Availability1 = {
  /** Whether the item is available. */
  inStock: boolean;
  /** Human-readable availability text. */
  text?: string | null;
};

export const availability1Schema: Schema<Availability1> = s.object<Availability1>({
  inStock: s.boolean(),
  text: s.optionalNullable(s.string()),
});
