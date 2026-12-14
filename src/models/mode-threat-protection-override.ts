import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * URL scanning mode for this request. `normal` checks URLs against Google Web Risk (+2 credits per
 * URL scanned).
 */
export const ModeThreatProtectionOverride = {
  Off: "off",
  Normal: "normal",
} as const;
export type ModeThreatProtectionOverride =
  | (typeof ModeThreatProtectionOverride)[keyof typeof ModeThreatProtectionOverride]
  | (string & {});

export const modeThreatProtectionOverrideSchema: EnumSchema<ModeThreatProtectionOverride> =
  s.enumOf<ModeThreatProtectionOverride>(ModeThreatProtectionOverride);
