import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrape402Error = {
  error?: string;
};

export const batchScrape402ErrorSchema: Schema<BatchScrape402Error> = s.object<BatchScrape402Error>({
  error: s.optional(s.string()),
});
