import { s, type Schema } from "../core/index.js";

export type SupportDocsSearchRequest = {
  question: string;
};

export const supportDocsSearchRequestSchema: Schema<SupportDocsSearchRequest> =
  s.object<SupportDocsSearchRequest>({
    question: s.string(),
  });
