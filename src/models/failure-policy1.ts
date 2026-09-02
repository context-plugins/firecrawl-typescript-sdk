import { s, type EnumSchema } from "../core/index.js";

export const FailurePolicy1 = {
  Open: "open",
  Closed: "closed",
} as const;
export type FailurePolicy1 = (typeof FailurePolicy1)[keyof typeof FailurePolicy1] | (string & {});

export const failurePolicy1Schema: EnumSchema<FailurePolicy1> = s.enumOf<FailurePolicy1>(FailurePolicy1);
