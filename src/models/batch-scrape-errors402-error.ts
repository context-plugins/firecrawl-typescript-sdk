import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BatchScrapeErrors402Error = {
  error?: string;
};

export const batchScrapeErrors402ErrorSchema: Schema<BatchScrapeErrors402Error> =
  s.object<BatchScrapeErrors402Error>({
    error: s.optional(s.string()),
  });
