import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type OriginalPrice = {
  amount: number;
  currency?: string;
  formatted?: string;
};

export const originalPriceSchema: Schema<OriginalPrice> = s.object<OriginalPrice>({
  amount: s.number(),
  currency: s.optional(s.string()),
  formatted: s.optional(s.string()),
});
