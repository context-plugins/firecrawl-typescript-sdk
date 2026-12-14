import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataCrawlParamsPreviewResponseInternalSchema,
  dataCrawlParamsPreviewResponseSchema,
  type DataCrawlParamsPreviewResponse,
} from "./data-crawl-params-preview-response.js";

export type CrawlParamsPreviewResponse = {
  success?: boolean;
  data?: DataCrawlParamsPreviewResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const crawlParamsPreviewResponseProperties: s.Shape<CrawlParamsPreviewResponse> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => dataCrawlParamsPreviewResponseInternalSchema)),
};

export const crawlParamsPreviewResponseInternalSchema: Schema<CrawlParamsPreviewResponse> =
  s.object<CrawlParamsPreviewResponse>(crawlParamsPreviewResponseProperties, {
    additionalProperties: s.json(),
  });

export const crawlParamsPreviewResponseSchema: Schema<CrawlParamsPreviewResponse> = s.lazySchema(() =>
  s.object<CrawlParamsPreviewResponse>(
    {
      ...crawlParamsPreviewResponseProperties,
      data: s.optional(s.lazy(() => dataCrawlParamsPreviewResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
