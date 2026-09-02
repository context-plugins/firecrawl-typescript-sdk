import { s, type Schema } from "../core/index.js";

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
