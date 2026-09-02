import { s, type Schema } from "../core/index.js";

export type BatchScrapeErrors500Error1 = {
  error?: string;
};

export const batchScrapeErrors500Error1Schema: Schema<BatchScrapeErrors500Error1> =
  s.object<BatchScrapeErrors500Error1>({
    error: s.optional(s.string()),
  });
