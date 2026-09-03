import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Language = {
  Python: "python",
  Node: "node",
  Bash: "bash",
} as const;
export type Language = (typeof Language)[keyof typeof Language] | (string & {});

export const languageSchema: EnumSchema<Language> = s.enumOf<Language>(Language);
