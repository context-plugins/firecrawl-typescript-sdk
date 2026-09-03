import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type TeamQueueStatusResponse = {
  success?: boolean;
  jobsInQueue?: number;
  activeJobsInQueue?: number;
  waitingJobsInQueue?: number;
  maxConcurrency?: number;
  mostRecentSuccess?: Date | null;
};

export const teamQueueStatusResponseSchema: Schema<TeamQueueStatusResponse> =
  s.object<TeamQueueStatusResponse>({
    success: s.optional(s.boolean()),
    jobsInQueue: s.optional(s.number()),
    activeJobsInQueue: s.optional(s.number()),
    waitingJobsInQueue: s.optional(s.number()),
    maxConcurrency: s.optional(s.number()),
    mostRecentSuccess: s.optionalNullable(s.dateTime()),
  });
