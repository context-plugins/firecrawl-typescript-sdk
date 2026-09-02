import { s, type EnumSchema } from "../core/index.js";

export const FailurePolicy = {
  Open: "open",
  Closed: "closed",
} as const;
export type FailurePolicy = (typeof FailurePolicy)[keyof typeof FailurePolicy] | (string & {});

export const failurePolicySchema: EnumSchema<FailurePolicy> = s.enumOf<FailurePolicy>(FailurePolicy);
