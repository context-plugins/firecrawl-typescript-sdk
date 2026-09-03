import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlParamsPreview400Error = {
  success?: boolean;
  error?: string;
};

export const crawlParamsPreview400ErrorSchema: Schema<CrawlParamsPreview400Error> =
  s.object<CrawlParamsPreview400Error>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
