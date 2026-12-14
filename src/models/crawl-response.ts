import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrawlResponse = {
  success?: boolean;
  id?: string;
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const crawlResponseProperties: s.Shape<CrawlResponse> = {
  success: s.optional(s.boolean()),
  id: s.optional(s.string()),
  url: s.optional(s.string()),
};

export const crawlResponseInternalSchema: Schema<CrawlResponse> = s.object<CrawlResponse>(
  crawlResponseProperties,
  { additionalProperties: s.json() },
);

export const crawlResponseSchema: Schema<CrawlResponse> = s.lazySchema(() =>
  s.object<CrawlResponse>(
    {
      ...crawlResponseProperties,
      url: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
