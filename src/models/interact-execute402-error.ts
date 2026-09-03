import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type InteractExecute402Error = {
  error?: string;
};

export const interactExecute402ErrorSchema: Schema<InteractExecute402Error> =
  s.object<InteractExecute402Error>({
    error: s.optional(s.string()),
  });
