import { s, type Schema } from "../core/index.js";

export type CrawlParamsPreview500Error = {
  success?: boolean;
  error?: string;
};

export const crawlParamsPreview500ErrorSchema: Schema<CrawlParamsPreview500Error> =
  s.object<CrawlParamsPreview500Error>({
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  });
