import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type SupportDocsSearchRequest = {
  /** Documentation question to answer. */
  question: string;
};

export const supportDocsSearchRequestSchema: Schema<SupportDocsSearchRequest> =
  s.object<SupportDocsSearchRequest>({
    question: s.string(),
  });
