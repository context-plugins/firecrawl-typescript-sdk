import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Execute JavaScript code on the page */
export const TypeExecuteJavaScript = {
  ExecuteJavascript: "executeJavascript",
} as const;
export type TypeExecuteJavaScript =
  | (typeof TypeExecuteJavaScript)[keyof typeof TypeExecuteJavaScript]
  | (string & {});

export const typeExecuteJavaScriptSchema: EnumSchema<TypeExecuteJavaScript> =
  s.enumOf<TypeExecuteJavaScript>(TypeExecuteJavaScript);
