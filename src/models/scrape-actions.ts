import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScrapeActions = {
  url?: string;
  html?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scrapeActionsSchema: Schema<ScrapeActions> = s.object<ScrapeActions>(
  {
    url: s.optional(s.string()),
    html: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
