import { s, type EnumSchema } from "../core/index.js";

export const Issue = {
  Ok: "ok",
  Degraded: "degraded",
  Unavailable: "unavailable",
  Skipped: "skipped",
} as const;
export type Issue = (typeof Issue)[keyof typeof Issue] | (string & {});

export const issueSchema: EnumSchema<Issue> = s.enumOf<Issue>(Issue);
