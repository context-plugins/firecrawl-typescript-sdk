import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ExecuteJavaScript = {
  type: "executeJavascript";
  script: string;
};

export const executeJavaScriptSchema: Schema<ExecuteJavaScript> = s.object<ExecuteJavaScript>({
  type: s.literal("executeJavascript"),
  script: s.string(),
});
