import { s, type Schema } from "../core/index.js";

export type BatchScrapeErrors429Error1 = {
  error?: string;
};

export const batchScrapeErrors429Error1Schema: Schema<BatchScrapeErrors429Error1> =
  s.object<BatchScrapeErrors429Error1>({
    error: s.optional(s.string()),
  });
