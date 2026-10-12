import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type InteractResponse2 = {
  success?: boolean;
  /** Total session duration in milliseconds */
  sessionDurationMs?: number;
  /** Number of credits billed for the session */
  creditsBilled?: number;
};

export const interactResponse2Schema: Schema<InteractResponse2> = s.object<InteractResponse2>({
  success: s.optional(s.boolean()),
  sessionDurationMs: s.optional(s.int()),
  creditsBilled: s.optional(s.float64()),
});
