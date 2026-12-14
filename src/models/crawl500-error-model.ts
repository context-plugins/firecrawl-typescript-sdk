import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Crawl500ErrorModel = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawl500ErrorModelSchema: Schema<Crawl500ErrorModel> = s.object<Crawl500ErrorModel>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
