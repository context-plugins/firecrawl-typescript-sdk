import { s, type Schema } from "../core/index.js";

export type BatchScrapeErrors402Error1 = {
  error?: string;
};

export const batchScrapeErrors402Error1Schema: Schema<BatchScrapeErrors402Error1> =
  s.object<BatchScrapeErrors402Error1>({
    error: s.optional(s.string()),
  });
