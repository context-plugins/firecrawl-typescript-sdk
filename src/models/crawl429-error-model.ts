import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Crawl429ErrorModel = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawl429ErrorModelSchema: Schema<Crawl429ErrorModel> = s.object<Crawl429ErrorModel>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
