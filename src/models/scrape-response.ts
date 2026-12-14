import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataScrapeResponseInternalSchema,
  dataScrapeResponseSchema,
  type DataScrapeResponse,
} from "./data-scrape-response.js";

export type ScrapeResponse = {
  success?: boolean;
  data?: DataScrapeResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const scrapeResponseProperties: s.Shape<ScrapeResponse> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => dataScrapeResponseInternalSchema)),
};

export const scrapeResponseInternalSchema: Schema<ScrapeResponse> = s.object<ScrapeResponse>(
  scrapeResponseProperties,
  { additionalProperties: s.json() },
);

export const scrapeResponseSchema: Schema<ScrapeResponse> = s.lazySchema(() =>
  s.object<ScrapeResponse>(
    {
      ...scrapeResponseProperties,
      data: s.optional(s.lazy(() => dataScrapeResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
