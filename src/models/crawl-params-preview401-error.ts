import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlParamsPreview401Error = {
  success?: boolean;
  error?: string;
};

export const crawlParamsPreview401ErrorSchema: Schema<CrawlParamsPreview401Error> =
  s.object<CrawlParamsPreview401Error>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
