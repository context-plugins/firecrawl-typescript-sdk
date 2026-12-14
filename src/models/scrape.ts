import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeScrapeSchema, type TypeScrape } from "./type-scrape.js";

export type Scrape = {
  /** Scrape the current page content, returns the url and the html. */
  type: TypeScrape;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scrapeSchema: Schema<Scrape> = s.object<Scrape>(
  {
    type: typeScrapeSchema,
  },
  { additionalProperties: s.json() },
);
