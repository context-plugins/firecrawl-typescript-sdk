import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Map402ErrorMapUrls = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const map402ErrorMapUrlsSchema: Schema<Map402ErrorMapUrls> = s.object<Map402ErrorMapUrls>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
