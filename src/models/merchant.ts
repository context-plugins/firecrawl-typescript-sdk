import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Merchant = {
  name: string;
  type?: string;
};

export const merchantSchema: Schema<Merchant> = s.object<Merchant>({
  name: s.string(),
  type: s.optional(s.string()),
});
