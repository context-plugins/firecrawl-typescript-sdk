import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** The merchant the menu belongs to. */
export type Merchant = {
  /** The merchant name. */
  name: string;
  /** The merchant type (e.g. 'restaurant'). */
  type?: string;
};

export const merchantSchema: Schema<Merchant> = s.object<Merchant>({
  name: s.string(),
  type: s.optional(s.string()),
});
