import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Issue = {
  Ok: "ok",
  Degraded: "degraded",
  Unavailable: "unavailable",
  Skipped: "skipped",
} as const;
export type Issue = (typeof Issue)[keyof typeof Issue] | (string & {});

export const issueSchema: EnumSchema<Issue> = s.enumOf<Issue>(Issue);
