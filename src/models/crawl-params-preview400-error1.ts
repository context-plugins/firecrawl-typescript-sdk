import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CrawlParamsPreview400Error1 = {
  success?: boolean;
  error?: string;
};

export const crawlParamsPreview400Error1Schema: Schema<CrawlParamsPreview400Error1> =
  s.object<CrawlParamsPreview400Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
