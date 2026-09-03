import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type InteractExecuteResponse = {
  success?: boolean;
  stdout?: string | null;
  result?: string | null;
  stderr?: string | null;
  exitCode?: number | null;
  killed?: boolean;
  error?: string | null;
};

export const interactExecuteResponseSchema: Schema<InteractExecuteResponse> =
  s.object<InteractExecuteResponse>({
    success: s.optional(s.boolean()),
    stdout: s.optionalNullable(s.string()),
    result: s.optionalNullable(s.string()),
    stderr: s.optionalNullable(s.string()),
    exitCode: s.optionalNullable(s.number()),
    killed: s.optional(s.boolean()),
    error: s.optionalNullable(s.string()),
  });
