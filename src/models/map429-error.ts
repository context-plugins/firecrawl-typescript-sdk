import { s, type Schema } from "../core/index.js";

export type Map429Error = {
  error?: string;
};

export const map429ErrorSchema: Schema<Map429Error> = s.object<Map429Error>({
  error: s.optional(s.string()),
});
