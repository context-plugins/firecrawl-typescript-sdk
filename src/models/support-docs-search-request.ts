import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SupportDocsSearchRequest = {
  /** Documentation question to answer. */
  question: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportDocsSearchRequestSchema: Schema<SupportDocsSearchRequest> =
  s.object<SupportDocsSearchRequest>(
    {
      question: s.string(),
    },
    { additionalProperties: s.json() },
  );
