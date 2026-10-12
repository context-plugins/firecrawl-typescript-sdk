import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { status4Schema, type Status4 } from "./status4.js";

export type ExtractStatusResponse = {
  success?: boolean;
  data?: Record<string, unknown>;
  /** The current status of the extract job */
  status?: Status4;
  expiresAt?: Date;
  /** The number of tokens used by the extract job. Only available if the job is completed. */
  tokensUsed?: number;
};

export const extractStatusResponseSchema: Schema<ExtractStatusResponse> = s.object<ExtractStatusResponse>({
  success: s.optional(s.boolean()),
  data: s.optional(s.record(s.string(), s.unknown())),
  status: s.optional(s.lazy(() => status4Schema)),
  expiresAt: s.optional(s.dateTime()),
  tokensUsed: s.optional(s.int()),
});
