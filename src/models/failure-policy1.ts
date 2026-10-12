import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows. */
export const FailurePolicy1 = {
  Open: "open",
  Closed: "closed",
} as const;
export type FailurePolicy1 = (typeof FailurePolicy1)[keyof typeof FailurePolicy1] | (string & {});

export const failurePolicy1Schema: EnumSchema<FailurePolicy1> = s.enumOf<FailurePolicy1>(FailurePolicy1);
