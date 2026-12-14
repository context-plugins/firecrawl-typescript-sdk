import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InteractResponseDeleteBrowserSession = {
  success?: boolean;
  /** Total session duration in milliseconds */
  sessionDurationMs?: number;
  /** Number of credits billed for the session */
  creditsBilled?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interactResponseDeleteBrowserSessionSchema: Schema<InteractResponseDeleteBrowserSession> =
  s.object<InteractResponseDeleteBrowserSession>(
    {
      success: s.optional(s.boolean()),
      sessionDurationMs: s.optional(s.int()),
      creditsBilled: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
