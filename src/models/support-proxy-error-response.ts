import { s, type Schema } from "../core/index.js";

export type SupportProxyErrorResponse = {
  error?: string;
};

export const supportProxyErrorResponseSchema: Schema<SupportProxyErrorResponse> =
  s.object<SupportProxyErrorResponse>({
    error: s.optional(s.string()),
  });
