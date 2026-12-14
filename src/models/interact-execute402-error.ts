import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InteractExecute402Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interactExecute402ErrorSchema: Schema<InteractExecute402Error> =
  s.object<InteractExecute402Error>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
