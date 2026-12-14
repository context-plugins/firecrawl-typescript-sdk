import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ModeResearchRelatedPapers = {
  Similar: "similar",
  Citers: "citers",
  References: "references",
} as const;
export type ModeResearchRelatedPapers =
  | (typeof ModeResearchRelatedPapers)[keyof typeof ModeResearchRelatedPapers]
  | (string & {});

export const modeResearchRelatedPapersSchema: EnumSchema<ModeResearchRelatedPapers> =
  s.enumOf<ModeResearchRelatedPapers>(ModeResearchRelatedPapers);
