import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Extract400Error = {
  error?: string;
};

export const extract400ErrorSchema: Schema<Extract400Error> = s.object<Extract400Error>({
  error: s.optional(s.string()),
});
