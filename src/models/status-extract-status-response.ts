import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the extract job */
export const StatusExtractStatusResponse = {
  Completed: "completed",
  Processing: "processing",
  Failed: "failed",
  Cancelled: "cancelled",
} as const;
export type StatusExtractStatusResponse =
  | (typeof StatusExtractStatusResponse)[keyof typeof StatusExtractStatusResponse]
  | (string & {});

export const statusExtractStatusResponseSchema: EnumSchema<StatusExtractStatusResponse> =
  s.enumOf<StatusExtractStatusResponse>(StatusExtractStatusResponse);
