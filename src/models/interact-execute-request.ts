import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const interactExecuteRequestProperties: s.Shape<InteractExecuteRequest> = {
  code: s.string(),
  language: s.defaulted(languageSchema, Language.Node),
  timeout: s.optional(s.int()),
};

export const interactExecuteRequestInternalSchema: Schema<InteractExecuteRequest> =
  s.object<InteractExecuteRequest>(interactExecuteRequestProperties, { additionalProperties: s.json() });

export const interactExecuteRequestSchema: Schema<InteractExecuteRequest> = s.lazySchema(() =>
  s.object<InteractExecuteRequest>(
    {
      ...interactExecuteRequestProperties,
      code: s.string().check(s.minLength(1), s.maxLength(100000)),
      timeout: s.optional(s.int().check(s.gte(1), s.lte(300))),
    },
    { additionalProperties: s.json() },
  ),
);
