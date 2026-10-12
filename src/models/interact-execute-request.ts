import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { Language, languageSchema } from "./language.js";

export type InteractExecuteRequest = {
  /** Code to execute in the browser sandbox */
  code: string;
  /**
   * Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI
   * commands.
   *
   * @default Language.Node
   */
  language?: Language;
  /** Execution timeout in seconds */
  timeout?: number;
};

export const interactExecuteRequestSchema: Schema<InteractExecuteRequest> = s.object<InteractExecuteRequest>({
  code: s.string(),
  language: s.defaulted(languageSchema, Language.Node),
  timeout: s.optional(s.int()),
});
