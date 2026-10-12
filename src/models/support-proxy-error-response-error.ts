import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type SupportProxyErrorResponseError = {
  /** Support proxy or upstream error code. */
  error?: string;
};

export const supportProxyErrorResponseErrorSchema: Schema<SupportProxyErrorResponseError> =
  s.object<SupportProxyErrorResponseError>({
    error: s.optional(s.string()),
  });
