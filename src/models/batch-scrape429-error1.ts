import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrape429Error1 = {
  error?: string;
};

export const batchScrape429Error1Schema: Schema<BatchScrape429Error1> = s.object<BatchScrape429Error1>({
  error: s.optional(s.string()),
});
