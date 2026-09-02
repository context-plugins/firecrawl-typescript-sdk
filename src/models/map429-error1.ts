import { s, type Schema } from "../core/index.js";

export type Map429Error1 = {
  error?: string;
};

export const map429Error1Schema: Schema<Map429Error1> = s.object<Map429Error1>({
  error: s.optional(s.string()),
});
