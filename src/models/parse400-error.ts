import { s, type Schema } from "../core/index.js";

export type Parse400Error = {
  success?: boolean;
  code?: string;
  error?: string;
};

export const parse400ErrorSchema: Schema<Parse400Error> = s.object<Parse400Error>({
  success: s.optional(s.boolean()),
  code: s.optional(s.string()),
  error: s.optional(s.string()),
});
