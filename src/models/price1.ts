import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Price1 = {
  amount: number;
  currency?: string;
  formatted?: string;
};

export const price1Schema: Schema<Price1> = s.object<Price1>({
  amount: s.number(),
  currency: s.optional(s.string()),
  formatted: s.optional(s.string()),
});
