import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeExecuteJavaScriptSchema, type TypeExecuteJavaScript } from "./type-execute-java-script.js";

export type ExecuteJavaScript = {
  /** Execute JavaScript code on the page */
  type: TypeExecuteJavaScript;
  /** JavaScript code to execute */
  script: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeJavaScriptSchema: Schema<ExecuteJavaScript> = s.object<ExecuteJavaScript>(
  {
    type: typeExecuteJavaScriptSchema,
    script: s.string(),
  },
  { additionalProperties: s.json() },
);
