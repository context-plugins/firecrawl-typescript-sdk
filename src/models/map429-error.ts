import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Map429Error = {
  error?: string;
};

export const map429ErrorSchema: Schema<Map429Error> = s.object<Map429Error>({
  error: s.optional(s.string()),
});
