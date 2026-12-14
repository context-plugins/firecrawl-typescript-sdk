import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { Language, languageSchema } from "./language.js";

export type ScrapeInteractRequest = {
  /** Code to execute in the scrape-bound browser sandbox */
  code: string;
  /**
   * Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI
   * commands.
   *
   * @default Language.Node
   */
  language?: Language;
  /** Execution timeout in seconds @default 30 */
  timeout?: number;
  /** Optional origin label used for execution telemetry */
  origin?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const scrapeInteractRequestProperties: s.Shape<ScrapeInteractRequest> = {
  code: s.string(),
  language: s.defaulted(languageSchema, Language.Node),
  timeout: s.defaulted(s.int(), 30),
  origin: s.optional(s.string()),
};

export const scrapeInteractRequestInternalSchema: Schema<ScrapeInteractRequest> =
  s.object<ScrapeInteractRequest>(scrapeInteractRequestProperties, { additionalProperties: s.json() });

export const scrapeInteractRequestSchema: Schema<ScrapeInteractRequest> = s.lazySchema(() =>
  s.object<ScrapeInteractRequest>(
    {
      ...scrapeInteractRequestProperties,
      code: s.string().check(s.minLength(1), s.maxLength(100000)),
      timeout: s.defaulted(s.int().check(s.gte(1), s.lte(300)), 30),
    },
    { additionalProperties: s.json() },
  ),
);
