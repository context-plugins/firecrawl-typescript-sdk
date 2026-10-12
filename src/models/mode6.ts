import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2
 * credits per URL scanned).
 */
export const Mode6 = {
  Off: "off",
  Normal: "normal",
} as const;
export type Mode6 = (typeof Mode6)[keyof typeof Mode6] | (string & {});

export const mode6Schema: EnumSchema<Mode6> = s.enumOf<Mode6>(Mode6);
