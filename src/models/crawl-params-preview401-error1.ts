import { s, type Schema } from "../core/index.js";

export type CrawlParamsPreview401Error1 = {
  success?: boolean;
  error?: string;
};

export const crawlParamsPreview401Error1Schema: Schema<CrawlParamsPreview401Error1> =
  s.object<CrawlParamsPreview401Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
