import { s, type Schema } from "../core/index.js";

export type Map500Error = {
  error?: string;
};

export const map500ErrorSchema: Schema<Map500Error> = s.object<Map500Error>({
  error: s.optional(s.string()),
});
