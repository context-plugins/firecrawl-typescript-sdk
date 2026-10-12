import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases
 * recall with additional heuristics, and `fast` uses heuristics without the model call.
 */
export const Mode2 = {
  Accurate: "accurate",
  Aggressive: "aggressive",
  Fast: "fast",
} as const;
export type Mode2 = (typeof Mode2)[keyof typeof Mode2] | (string & {});

export const mode2Schema: EnumSchema<Mode2> = s.enumOf<Mode2>(Mode2);
