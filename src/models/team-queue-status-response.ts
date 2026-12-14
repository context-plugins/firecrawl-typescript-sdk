import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TeamQueueStatusResponse = {
  success?: boolean;
  /** Number of jobs currently in your queue */
  jobsInQueue?: number;
  /** Number of jobs currently active */
  activeJobsInQueue?: number;
  /** Number of jobs currently waiting */
  waitingJobsInQueue?: number;
  /** Maximum number of concurrent active jobs based on your plan */
  maxConcurrency?: number;
  /** Timestamp of the most recent successful job */
  mostRecentSuccess?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamQueueStatusResponseSchema: Schema<TeamQueueStatusResponse> =
  s.object<TeamQueueStatusResponse>(
    {
      success: s.optional(s.boolean()),
      jobsInQueue: s.optional(s.float64()),
      activeJobsInQueue: s.optional(s.float64()),
      waitingJobsInQueue: s.optional(s.float64()),
      maxConcurrency: s.optional(s.float64()),
      mostRecentSuccess: s.optionalNullable(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
