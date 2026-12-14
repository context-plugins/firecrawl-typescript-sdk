import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows. */
export const FailurePolicyVariantJahuaq = {
  Open: "open",
  Closed: "closed",
} as const;
export type FailurePolicyVariantJahuaq =
  | (typeof FailurePolicyVariantJahuaq)[keyof typeof FailurePolicyVariantJahuaq]
  | (string & {});

export const failurePolicyVariantJahuaqSchema: EnumSchema<FailurePolicyVariantJahuaq> =
  s.enumOf<FailurePolicyVariantJahuaq>(FailurePolicyVariantJahuaq);
