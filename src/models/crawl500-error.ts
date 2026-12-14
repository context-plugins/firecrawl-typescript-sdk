import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Crawl500Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawl500ErrorSchema: Schema<Crawl500Error> = s.object<Crawl500Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
