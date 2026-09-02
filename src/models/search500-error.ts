import { s, type Schema } from "../core/index.js";

export type Search500Error = {
  success?: boolean;
  code?: string;
  error?: string;
};

export const search500ErrorSchema: Schema<Search500Error> = s.object<Search500Error>({
  success: s.optional(s.boolean()),
  code: s.optional(s.string()),
  error: s.optional(s.string()),
});
