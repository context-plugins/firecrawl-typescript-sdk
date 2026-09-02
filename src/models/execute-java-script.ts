import { s, type Schema } from "../core/index.js";
import { type26Schema, type Type26 } from "./type26.js";

export type ExecuteJavaScript = {
  type: Type26;
  script: string;
};

export const executeJavaScriptSchema: Schema<ExecuteJavaScript> = s.object<ExecuteJavaScript>({
  type: type26Schema,
  script: s.string(),
});
