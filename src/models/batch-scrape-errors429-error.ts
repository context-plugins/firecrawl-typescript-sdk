import { s, type Schema } from "../core/index.js";

export type BatchScrapeErrors429Error = {
  error?: string;
};

export const batchScrapeErrors429ErrorSchema: Schema<BatchScrapeErrors429Error> =
  s.object<BatchScrapeErrors429Error>({
    error: s.optional(s.string()),
  });
