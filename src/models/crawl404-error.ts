import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Crawl404Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawl404ErrorSchema: Schema<Crawl404Error> = s.object<Crawl404Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
