import { s, type Schema } from "../core/index.js";

export type Extract500Error = {
  error?: string;
};

export const extract500ErrorSchema: Schema<Extract500Error> = s.object<Extract500Error>({
  error: s.optional(s.string()),
});
