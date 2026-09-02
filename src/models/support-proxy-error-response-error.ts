import { s, type Schema } from "../core/index.js";

export type SupportProxyErrorResponseError = {
  error?: string;
};

export const supportProxyErrorResponseErrorSchema: Schema<SupportProxyErrorResponseError> =
  s.object<SupportProxyErrorResponseError>({
    error: s.optional(s.string()),
  });
