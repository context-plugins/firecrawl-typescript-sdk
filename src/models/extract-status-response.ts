import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusExtractStatusResponseSchema,
  type StatusExtractStatusResponse,
} from "./status-extract-status-response.js";

export type ExtractStatusResponse = {
  success?: boolean;
  data?: Record<string, unknown>;
  /** The current status of the extract job */
  status?: StatusExtractStatusResponse;
  expiresAt?: Date;
  /** The number of tokens used by the extract job. Only available if the job is completed. */
  tokensUsed?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractStatusResponseSchema: Schema<ExtractStatusResponse> = s.object<ExtractStatusResponse>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.record(s.string(), s.unknown())),
    status: s.optional(s.lazy(() => statusExtractStatusResponseSchema)),
    expiresAt: s.optional(s.dateTime()),
    tokensUsed: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
