import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScrapeInteract429Error = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scrapeInteract429ErrorSchema: Schema<ScrapeInteract429Error> = s.object<ScrapeInteract429Error>(
  {
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
