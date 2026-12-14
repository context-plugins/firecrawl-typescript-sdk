import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SupportProxyErrorResponseError = {
  /** Support proxy or upstream error code. */
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportProxyErrorResponseErrorSchema: Schema<SupportProxyErrorResponseError> =
  s.object<SupportProxyErrorResponseError>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
