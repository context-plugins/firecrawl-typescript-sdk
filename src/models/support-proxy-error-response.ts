import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SupportProxyErrorResponse = {
  /** Support proxy or upstream error code. */
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportProxyErrorResponseSchema: Schema<SupportProxyErrorResponse> =
  s.object<SupportProxyErrorResponse>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
