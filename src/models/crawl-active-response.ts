import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { crawlInternalSchema, crawlSchema, type Crawl } from "./crawl.js";

export type CrawlActiveResponse = {
  success: boolean;
  crawls?: Crawl[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const crawlActiveResponseProperties: s.Shape<CrawlActiveResponse> = {
  success: s.boolean(),
  crawls: s.optional(s.array(s.lazy(() => crawlInternalSchema))),
};

export const crawlActiveResponseInternalSchema: Schema<CrawlActiveResponse> = s.object<CrawlActiveResponse>(
  crawlActiveResponseProperties,
  { additionalProperties: s.json() },
);

export const crawlActiveResponseSchema: Schema<CrawlActiveResponse> = s.lazySchema(() =>
  s.object<CrawlActiveResponse>(
    {
      ...crawlActiveResponseProperties,
      crawls: s.optional(s.array(s.lazy(() => crawlSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
