import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrapeErrors500Error = {
  error?: string;
};

export const batchScrapeErrors500ErrorSchema: Schema<BatchScrapeErrors500Error> =
  s.object<BatchScrapeErrors500Error>({
    error: s.optional(s.string()),
  });
