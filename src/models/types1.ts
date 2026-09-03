import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Types1 = {
  Doc: "doc",
  Issue: "issue",
  PullRequest: "pull_request",
  Readme: "readme",
} as const;
export type Types1 = (typeof Types1)[keyof typeof Types1] | (string & {});

export const types1Schema: EnumSchema<Types1> = s.enumOf<Types1>(Types1);
