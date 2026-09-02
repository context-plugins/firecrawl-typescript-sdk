import { s, type Schema } from "../core/index.js";

export type CrawlParamsPreview500Error1 = {
  success?: boolean;
  error?: string;
};

export const crawlParamsPreview500Error1Schema: Schema<CrawlParamsPreview500Error1> =
  s.object<CrawlParamsPreview500Error1>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
