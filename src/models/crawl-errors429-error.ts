import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrawlErrors429Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawlErrors429ErrorSchema: Schema<CrawlErrors429Error> = s.object<CrawlErrors429Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
