import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI
 * commands.
 */
export const Language = {
  Python: "python",
  Node: "node",
  Bash: "bash",
} as const;
export type Language = (typeof Language)[keyof typeof Language] | (string & {});

export const languageSchema: EnumSchema<Language> = s.enumOf<Language>(Language);
