import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * What to do when the classifier can't be reached: `closed` blocks the request, `open` allows it.
 */
export const FailurePolicy = {
  Open: "open",
  Closed: "closed",
} as const;
export type FailurePolicy = (typeof FailurePolicy)[keyof typeof FailurePolicy] | (string & {});

export const failurePolicySchema: EnumSchema<FailurePolicy> = s.enumOf<FailurePolicy>(FailurePolicy);
