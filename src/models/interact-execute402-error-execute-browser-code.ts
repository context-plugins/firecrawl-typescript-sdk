import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InteractExecute402ErrorExecuteBrowserCode = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interactExecute402ErrorExecuteBrowserCodeSchema: Schema<InteractExecute402ErrorExecuteBrowserCode> =
  s.object<InteractExecute402ErrorExecuteBrowserCode>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
