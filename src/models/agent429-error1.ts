import { s, type Schema } from "../core/index.js";

export type Agent429Error1 = {
  error?: string;
};

export const agent429Error1Schema: Schema<Agent429Error1> = s.object<Agent429Error1>({
  error: s.optional(s.string()),
});
