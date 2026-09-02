import { s, type EnumSchema } from "../core/index.js";

export const Status4 = {
  Completed: "completed",
  Processing: "processing",
  Failed: "failed",
  Cancelled: "cancelled",
} as const;
export type Status4 = (typeof Status4)[keyof typeof Status4] | (string & {});

export const status4Schema: EnumSchema<Status4> = s.enumOf<Status4>(Status4);
