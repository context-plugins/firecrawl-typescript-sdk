import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrapeErrors500Error1 = {
  error?: string;
};

export const batchScrapeErrors500Error1Schema: Schema<BatchScrapeErrors500Error1> =
  s.object<BatchScrapeErrors500Error1>({
    error: s.optional(s.string()),
  });
