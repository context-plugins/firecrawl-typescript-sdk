import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ResearchPaperSignals = {
  /** Raw structural graph signal. */
  structural: number;
  /** Semantic score from the intent search. */
  semantic: number;
  /** Structural expansion article-rank score. */
  articleRank: number;
  /** Number of distinct seeds connected to this candidate. */
  seedOverlap: number;
};

export const researchPaperSignalsSchema: Schema<ResearchPaperSignals> = s.object<ResearchPaperSignals>({
  structural: s.float64(),
  semantic: s.float64(),
  articleRank: s.float64(),
  seedOverlap: s.int(),
});
