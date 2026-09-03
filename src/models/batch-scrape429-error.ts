import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrape429Error = {
  error?: string;
};

export const batchScrape429ErrorSchema: Schema<BatchScrape429Error> = s.object<BatchScrape429Error>({
  error: s.optional(s.string()),
});
