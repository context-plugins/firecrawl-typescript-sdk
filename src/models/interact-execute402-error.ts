import { s, type Schema } from "../core/index.js";

export type InteractExecute402Error = {
  error?: string;
};

export const interactExecute402ErrorSchema: Schema<InteractExecute402Error> =
  s.object<InteractExecute402Error>({
    error: s.optional(s.string()),
  });
