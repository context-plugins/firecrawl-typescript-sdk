import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrawlActive500Error = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawlActive500ErrorSchema: Schema<CrawlActive500Error> = s.object<CrawlActive500Error>(
  {
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
