import { s, type Schema } from "../core/index.js";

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
