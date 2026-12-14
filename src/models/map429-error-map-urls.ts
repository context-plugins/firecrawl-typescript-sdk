import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Map429ErrorMapUrls = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const map429ErrorMapUrlsSchema: Schema<Map429ErrorMapUrls> = s.object<Map429ErrorMapUrls>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
