import { s, type Schema } from "../core/index.js";

export type Extract400Error = {
  error?: string;
};

export const extract400ErrorSchema: Schema<Extract400Error> = s.object<Extract400Error>({
  error: s.optional(s.string()),
});
