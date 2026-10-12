import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type SupportProxyErrorResponse = {
  /** Support proxy or upstream error code. */
  error?: string;
};

export const supportProxyErrorResponseSchema: Schema<SupportProxyErrorResponse> =
  s.object<SupportProxyErrorResponse>({
    error: s.optional(s.string()),
  });
