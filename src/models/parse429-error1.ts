import { s, type Schema } from "../core/index.js";

export type Parse429Error1 = {
  error?: string;
};

export const parse429Error1Schema: Schema<Parse429Error1> = s.object<Parse429Error1>({
  error: s.optional(s.string()),
});
