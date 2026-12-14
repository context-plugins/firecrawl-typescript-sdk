import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusQueued = {
  Queued: "queued",
  Running: "running",
  Completed: "completed",
  Failed: "failed",
  Partial: "partial",
  SkippedOverlap: "skipped_overlap",
} as const;
export type StatusQueued = (typeof StatusQueued)[keyof typeof StatusQueued] | (string & {});

export const statusQueuedSchema: EnumSchema<StatusQueued> = s.enumOf<StatusQueued>(StatusQueued);
