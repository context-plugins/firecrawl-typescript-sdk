import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeGitHub = {
  Github: "github",
} as const;
export type TypeGitHub = (typeof TypeGitHub)[keyof typeof TypeGitHub] | (string & {});

export const typeGitHubSchema: EnumSchema<TypeGitHub> = s.enumOf<TypeGitHub>(TypeGitHub);
