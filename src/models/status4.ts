import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the extract job */
export const Status4 = {
  Completed: "completed",
  Processing: "processing",
  Failed: "failed",
  Cancelled: "cancelled",
} as const;
export type Status4 = (typeof Status4)[keyof typeof Status4] | (string & {});

export const status4Schema: EnumSchema<Status4> = s.enumOf<Status4>(Status4);
