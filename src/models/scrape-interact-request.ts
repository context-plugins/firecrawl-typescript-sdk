import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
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
};

export const scrapeInteractRequestSchema: Schema<ScrapeInteractRequest> = s.object<ScrapeInteractRequest>({
  code: s.string(),
  language: s.defaulted(languageSchema, Language.Node),
  timeout: s.defaulted(s.int(), 30),
  origin: s.optional(s.string()),
});
