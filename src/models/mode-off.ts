import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2
 * credits per URL scanned).
 */
export const ModeOff = {
  Off: "off",
  Normal: "normal",
} as const;
export type ModeOff = (typeof ModeOff)[keyof typeof ModeOff] | (string & {});

export const modeOffSchema: EnumSchema<ModeOff> = s.enumOf<ModeOff>(ModeOff);
