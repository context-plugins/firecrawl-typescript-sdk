import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrape404Error1 = {
  error?: string;
};

export const batchScrape404Error1Schema: Schema<BatchScrape404Error1> = s.object<BatchScrape404Error1>({
  error: s.optional(s.string()),
});
