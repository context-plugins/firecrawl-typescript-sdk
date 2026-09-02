import { s, type EnumSchema } from "../core/index.js";

export const Language = {
  Python: "python",
  Node: "node",
  Bash: "bash",
} as const;
export type Language = (typeof Language)[keyof typeof Language] | (string & {});

export const languageSchema: EnumSchema<Language> = s.enumOf<Language>(Language);
