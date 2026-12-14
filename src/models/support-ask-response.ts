import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { confidenceSchema, type Confidence } from "./confidence.js";

export type SupportAskResponse = {
  /** Diagnosis and recommended fix. */
  answer?: string;
  confidence?: Confidence;
  /** Machine-readable API parameters that may fix the issue. */
  fixParameters?: Record<string, unknown> | null;
  /** Validation result when the support agent tested or attempted a fix. */
  validation?: Record<string, unknown> | null;
  /** Present when the support agent is blocked or needs more information. */
  feedback?: Record<string, unknown> | null;
  /** Total support-agent execution time in milliseconds. */
  durationMs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportAskResponseSchema: Schema<SupportAskResponse> = s.object<SupportAskResponse>(
  {
    answer: s.optional(s.string()),
    confidence: s.optional(s.lazy(() => confidenceSchema)),
    fixParameters: s.optionalNullable(s.record(s.string(), s.unknown())),
    validation: s.optionalNullable(s.record(s.string(), s.unknown())),
    feedback: s.optionalNullable(s.record(s.string(), s.unknown())),
    durationMs: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
