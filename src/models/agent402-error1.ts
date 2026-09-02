import { s, type Schema } from "../core/index.js";

export type Agent402Error1 = {
  error?: string;
};

export const agent402Error1Schema: Schema<Agent402Error1> = s.object<Agent402Error1>({
  error: s.optional(s.string()),
});
