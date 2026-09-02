import { s, type Schema } from "../core/index.js";

export type Agent402Error = {
  error?: string;
};

export const agent402ErrorSchema: Schema<Agent402Error> = s.object<Agent402Error>({
  error: s.optional(s.string()),
});
