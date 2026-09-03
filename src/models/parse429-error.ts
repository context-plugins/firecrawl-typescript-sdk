import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Parse429Error = {
  error?: string;
};

export const parse429ErrorSchema: Schema<Parse429Error> = s.object<Parse429Error>({
  error: s.optional(s.string()),
});
