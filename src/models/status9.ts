import { s, type EnumSchema } from "../core/index.js";

export const Status9 = {
  Processing: "processing",
  Completed: "completed",
  Failed: "failed",
} as const;
export type Status9 = (typeof Status9)[keyof typeof Status9] | (string & {});

export const status9Schema: EnumSchema<Status9> = s.enumOf<Status9>(Status9);
