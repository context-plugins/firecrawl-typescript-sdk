import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrawlParamsPreview400ErrorCrawlParamsPreview = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawlParamsPreview400ErrorCrawlParamsPreviewSchema: Schema<CrawlParamsPreview400ErrorCrawlParamsPreview> =
  s.object<CrawlParamsPreview400ErrorCrawlParamsPreview>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
