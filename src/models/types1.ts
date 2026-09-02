import { s, type EnumSchema } from "../core/index.js";

export const Types1 = {
  Doc: "doc",
  Issue: "issue",
  PullRequest: "pull_request",
  Readme: "readme",
} as const;
export type Types1 = (typeof Types1)[keyof typeof Types1] | (string & {});

export const types1Schema: EnumSchema<Types1> = s.enumOf<Types1>(Types1);
