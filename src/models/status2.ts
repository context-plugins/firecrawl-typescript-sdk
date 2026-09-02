import { s, type EnumSchema } from "../core/index.js";

export const Status2 = {
  Queued: "queued",
  Running: "running",
  Completed: "completed",
  Failed: "failed",
  Partial: "partial",
  SkippedOverlap: "skipped_overlap",
} as const;
export type Status2 = (typeof Status2)[keyof typeof Status2] | (string & {});

export const status2Schema: EnumSchema<Status2> = s.enumOf<Status2>(Status2);
