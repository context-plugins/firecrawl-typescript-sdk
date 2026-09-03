import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrape402Error1 = {
  error?: string;
};

export const batchScrape402Error1Schema: Schema<BatchScrape402Error1> = s.object<BatchScrape402Error1>({
  error: s.optional(s.string()),
});
