import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrape404Error = {
  error?: string;
};

export const batchScrape404ErrorSchema: Schema<BatchScrape404Error> = s.object<BatchScrape404Error>({
  error: s.optional(s.string()),
});
