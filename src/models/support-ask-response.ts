import { s, type Schema } from "../core/index.js";
import { confidenceSchema, type Confidence } from "./confidence.js";

export type SupportAskResponse = {
  answer?: string;
  confidence?: Confidence;
  fixParameters?: Record<string, unknown> | null;
  validation?: Record<string, unknown> | null;
  feedback?: Record<string, unknown> | null;
  durationMs?: number;
};

export const supportAskResponseSchema: Schema<SupportAskResponse> = s.object<SupportAskResponse>({
  answer: s.optional(s.string()),
  confidence: s.optional(s.lazy(() => confidenceSchema)),
  fixParameters: s.optionalNullable(s.record(s.string(), s.unknown())),
  validation: s.optionalNullable(s.record(s.string(), s.unknown())),
  feedback: s.optionalNullable(s.record(s.string(), s.unknown())),
  durationMs: s.optional(s.number()),
});
