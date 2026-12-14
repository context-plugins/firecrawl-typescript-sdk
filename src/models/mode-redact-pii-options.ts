import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases
 * recall with additional heuristics, and `fast` uses heuristics without the model call.
 */
export const ModeRedactPiiOptions = {
  Accurate: "accurate",
  Aggressive: "aggressive",
  Fast: "fast",
} as const;
export type ModeRedactPiiOptions =
  | (typeof ModeRedactPiiOptions)[keyof typeof ModeRedactPiiOptions]
  | (string & {});

export const modeRedactPiiOptionsSchema: EnumSchema<ModeRedactPiiOptions> =
  s.enumOf<ModeRedactPiiOptions>(ModeRedactPiiOptions);
