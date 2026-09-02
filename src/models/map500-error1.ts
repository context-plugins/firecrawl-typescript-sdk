import { s, type Schema } from "../core/index.js";

export type Map500Error1 = {
  error?: string;
};

export const map500Error1Schema: Schema<Map500Error1> = s.object<Map500Error1>({
  error: s.optional(s.string()),
});
