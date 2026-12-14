import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scrapeOptionsInternalSchema, scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";

/** The crawler options used for this crawl */
export type Options = {
  scrapeOptions?: ScrapeOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const optionsProperties: s.Shape<Options> = {
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsInternalSchema)),
};

export const optionsInternalSchema: Schema<Options> = s.object<Options>(optionsProperties, {
  additionalProperties: s.json(),
});

export const optionsSchema: Schema<Options> = s.lazySchema(() =>
  s.object<Options>(
    {
      ...optionsProperties,
      scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
