import { s, type Schema } from "../core/index.js";

export type JavascriptReturn = {
  type?: string;
  value?: Record<string, unknown>;
};

export const javascriptReturnSchema: Schema<JavascriptReturn> = s.object<JavascriptReturn>({
  type: s.optional(s.string()),
  value: s.optional(s.record(s.string(), s.unknown())),
});
