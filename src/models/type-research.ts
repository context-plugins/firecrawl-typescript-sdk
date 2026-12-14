import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeResearch = {
  Research: "research",
} as const;
export type TypeResearch = (typeof TypeResearch)[keyof typeof TypeResearch] | (string & {});

export const typeResearchSchema: EnumSchema<TypeResearch> = s.enumOf<TypeResearch>(TypeResearch);
