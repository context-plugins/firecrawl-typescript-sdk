import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scrapeOptionsInternalSchema, scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";
import { typeSchema, type Type } from "./type.js";

export type ScrapeTarget = {
  /** Optional stable ID for this target. Generated if omitted. */
  id?: string;
  type: Type;
  urls: string[];
  scrapeOptions?: ScrapeOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const scrapeTargetProperties: s.Shape<ScrapeTarget> = {
  id: s.optional(s.string()),
  type: typeSchema,
  urls: s.array(s.string()),
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsInternalSchema)),
};

export const scrapeTargetInternalSchema: Schema<ScrapeTarget> = s.object<ScrapeTarget>(
  scrapeTargetProperties,
  { additionalProperties: s.json() },
);

export const scrapeTargetSchema: Schema<ScrapeTarget> = s.lazySchema(() =>
  s.object<ScrapeTarget>(
    {
      ...scrapeTargetProperties,
      urls: s.array(s.string().check(s.url())).check(s.minLength(1)),
      scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
