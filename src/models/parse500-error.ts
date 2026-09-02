import { s, type Schema } from "../core/index.js";

export type Parse500Error = {
  success?: boolean;
  code?: string;
  error?: string;
};

export const parse500ErrorSchema: Schema<Parse500Error> = s.object<Parse500Error>({
  success: s.optional(s.boolean()),
  code: s.optional(s.string()),
  error: s.optional(s.string()),
});
