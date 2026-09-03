import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ResearchPaperSignals = {
  structural: number;
  semantic: number;
  articleRank: number;
  seedOverlap: number;
};

export const researchPaperSignalsSchema: Schema<ResearchPaperSignals> = s.object<ResearchPaperSignals>({
  structural: s.number(),
  semantic: s.number(),
  articleRank: s.number(),
  seedOverlap: s.number(),
});
