import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Merchant-specific identifiers for the item. */
export type Identifiers = {
  /** The merchant's own item ID. */
  merchantItemId?: string;
};

export const identifiersSchema: Schema<Identifiers> = s.object<Identifiers>({
  merchantItemId: s.optional(s.string()),
});
