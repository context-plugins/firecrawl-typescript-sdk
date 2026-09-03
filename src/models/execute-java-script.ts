import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type26Schema, type Type26 } from "./type26.js";

export type ExecuteJavaScript = {
  type: Type26;
  script: string;
};

export const executeJavaScriptSchema: Schema<ExecuteJavaScript> = s.object<ExecuteJavaScript>({
  type: type26Schema,
  script: s.string(),
});
