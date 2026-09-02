import { s, type Schema } from "../core/index.js";

export type Parse402Error = {
  error?: string;
};

export const parse402ErrorSchema: Schema<Parse402Error> = s.object<Parse402Error>({
  error: s.optional(s.string()),
});
