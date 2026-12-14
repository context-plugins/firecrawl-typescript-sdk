import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Scrape429Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scrape429ErrorSchema: Schema<Scrape429Error> = s.object<Scrape429Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
