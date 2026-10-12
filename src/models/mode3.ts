import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * URL scanning mode for this request. `normal` checks URLs against Google Web Risk (+2 credits per
 * URL scanned).
 */
export const Mode3 = {
  Off: "off",
  Normal: "normal",
} as const;
export type Mode3 = (typeof Mode3)[keyof typeof Mode3] | (string & {});

export const mode3Schema: EnumSchema<Mode3> = s.enumOf<Mode3>(Mode3);
