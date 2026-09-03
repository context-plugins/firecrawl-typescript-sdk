import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrapeErrors429Error1 = {
  error?: string;
};

export const batchScrapeErrors429Error1Schema: Schema<BatchScrapeErrors429Error1> =
  s.object<BatchScrapeErrors429Error1>({
    error: s.optional(s.string()),
  });
