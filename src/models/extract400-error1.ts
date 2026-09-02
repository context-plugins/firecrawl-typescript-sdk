import { s, type Schema } from "../core/index.js";

export type Extract400Error1 = {
  error?: string;
};

export const extract400Error1Schema: Schema<Extract400Error1> = s.object<Extract400Error1>({
  error: s.optional(s.string()),
});
