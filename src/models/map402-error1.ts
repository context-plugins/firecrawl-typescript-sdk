import { s, type Schema } from "../core/index.js";

export type Map402Error1 = {
  error?: string;
};

export const map402Error1Schema: Schema<Map402Error1> = s.object<Map402Error1>({
  error: s.optional(s.string()),
});
