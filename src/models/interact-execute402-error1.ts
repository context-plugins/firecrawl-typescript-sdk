import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type InteractExecute402Error1 = {
  error?: string;
};

export const interactExecute402Error1Schema: Schema<InteractExecute402Error1> =
  s.object<InteractExecute402Error1>({
    error: s.optional(s.string()),
  });
