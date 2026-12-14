import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Map500ErrorMapUrls = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const map500ErrorMapUrlsSchema: Schema<Map500ErrorMapUrls> = s.object<Map500ErrorMapUrls>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
