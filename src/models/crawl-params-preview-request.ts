import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrawlParamsPreviewRequest = {
  /** The URL to crawl */
  url: string;
  /** Natural language prompt describing what you want to crawl */
  prompt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const crawlParamsPreviewRequestProperties: s.Shape<CrawlParamsPreviewRequest> = {
  url: s.string(),
  prompt: s.string(),
};

export const crawlParamsPreviewRequestInternalSchema: Schema<CrawlParamsPreviewRequest> =
  s.object<CrawlParamsPreviewRequest>(crawlParamsPreviewRequestProperties, {
    additionalProperties: s.json(),
  });

export const crawlParamsPreviewRequestSchema: Schema<CrawlParamsPreviewRequest> = s.lazySchema(() =>
  s.object<CrawlParamsPreviewRequest>(
    {
      ...crawlParamsPreviewRequestProperties,
      url: s.string().check(s.url()),
      prompt: s.string().check(s.maxLength(10000)),
    },
    { additionalProperties: s.json() },
  ),
);
