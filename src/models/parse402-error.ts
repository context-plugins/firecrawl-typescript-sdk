import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Parse402Error = {
  error?: string;
};

export const parse402ErrorSchema: Schema<Parse402Error> = s.object<Parse402Error>({
  error: s.optional(s.string()),
});
