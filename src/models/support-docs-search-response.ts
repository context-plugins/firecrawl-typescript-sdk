import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { evidenceSchema, type Evidence } from "./evidence.js";
import { usageSchema, type Usage } from "./usage.js";

export type SupportDocsSearchResponse = {
  requestId?: string;
  answer?: string;
  evidence?: Evidence[];
  usage?: Usage;
  durationMs?: number;
};

export const supportDocsSearchResponseSchema: Schema<SupportDocsSearchResponse> =
  s.object<SupportDocsSearchResponse>({
    requestId: s.optional(s.string()),
    answer: s.optional(s.string()),
    evidence: s.optional(s.array(s.lazy(() => evidenceSchema))),
    usage: s.optional(s.lazy(() => usageSchema)),
    durationMs: s.optional(s.number()),
  });
