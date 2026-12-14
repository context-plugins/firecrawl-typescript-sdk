import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InteractExecuteResponse = {
  success?: boolean;
  /** Standard output from the code execution */
  stdout?: string | null;
  /** Standard output (alias for stdout) */
  result?: string | null;
  /** Standard error output from the code execution */
  stderr?: string | null;
  /** Exit code of the executed process */
  exitCode?: number | null;
  /** Whether the process was killed due to timeout */
  killed?: boolean;
  /** Error message if the code raised an exception */
  error?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interactExecuteResponseSchema: Schema<InteractExecuteResponse> =
  s.object<InteractExecuteResponse>(
    {
      success: s.optional(s.boolean()),
      stdout: s.optionalNullable(s.string()),
      result: s.optionalNullable(s.string()),
      stderr: s.optionalNullable(s.string()),
      exitCode: s.optionalNullable(s.int()),
      killed: s.optional(s.boolean()),
      error: s.optionalNullable(s.string()),
    },
    { additionalProperties: s.json() },
  );
