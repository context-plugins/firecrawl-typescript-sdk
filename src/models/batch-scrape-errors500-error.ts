import { s, type Schema } from "../core/index.js";

export type BatchScrapeErrors500Error = {
  error?: string;
};

export const batchScrapeErrors500ErrorSchema: Schema<BatchScrapeErrors500Error> =
  s.object<BatchScrapeErrors500Error>({
    error: s.optional(s.string()),
  });
