import { s, type Schema } from "../core/index.js";

export type Parse429Error = {
  error?: string;
};

export const parse429ErrorSchema: Schema<Parse429Error> = s.object<Parse429Error>({
  error: s.optional(s.string()),
});
