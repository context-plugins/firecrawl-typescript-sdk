import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Result kind. */
export const Type39 = {
  Doc: "doc",
  Issue: "issue",
  PullRequest: "pull_request",
  Readme: "readme",
} as const;
export type Type39 = (typeof Type39)[keyof typeof Type39] | (string & {});

export const type39Schema: EnumSchema<Type39> = s.enumOf<Type39>(Type39);
