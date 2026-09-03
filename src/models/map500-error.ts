import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Map500Error = {
  error?: string;
};

export const map500ErrorSchema: Schema<Map500Error> = s.object<Map500Error>({
  error: s.optional(s.string()),
});
