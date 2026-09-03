import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrapeErrors429Error = {
  error?: string;
};

export const batchScrapeErrors429ErrorSchema: Schema<BatchScrapeErrors429Error> =
  s.object<BatchScrapeErrors429Error>({
    error: s.optional(s.string()),
  });
