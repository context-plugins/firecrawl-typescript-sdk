import { s, type Schema } from "../core/index.js";

export type Agent429Error = {
  error?: string;
};

export const agent429ErrorSchema: Schema<Agent429Error> = s.object<Agent429Error>({
  error: s.optional(s.string()),
});
