import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrawlParamsPreview401ErrorCrawlParamsPreview = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawlParamsPreview401ErrorCrawlParamsPreviewSchema: Schema<CrawlParamsPreview401ErrorCrawlParamsPreview> =
  s.object<CrawlParamsPreview401ErrorCrawlParamsPreview>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
