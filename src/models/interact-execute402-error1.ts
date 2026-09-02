import { s, type Schema } from "../core/index.js";

export type InteractExecute402Error1 = {
  error?: string;
};

export const interactExecute402Error1Schema: Schema<InteractExecute402Error1> =
  s.object<InteractExecute402Error1>({
    error: s.optional(s.string()),
  });
