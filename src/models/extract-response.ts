import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExtractResponse = {
  success?: boolean;
  id?: string;
  /**
   * If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified
   * in the request. If there were no invalid URLs, this will be an empty array. If
   * ignoreInvalidURLs is false, this field will be undefined.
   */
  invalidUrLs?: string[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractResponseSchema: Schema<ExtractResponse> = s.object<ExtractResponse>(
  {
    success: s.optional(s.boolean()),
    id: s.optional(s.string()),
    invalidUrLs: s.optionalNullable(s.array(s.string())),
    _keysMap: {
      invalidUrLs: "invalidURLs",
    },
  },
  { additionalProperties: s.json() },
);
