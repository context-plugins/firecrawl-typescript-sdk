import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResearchPaperSignals = {
  /** Raw structural graph signal. */
  structural: number;
  /** Semantic score from the intent search. */
  semantic: number;
  /** Structural expansion article-rank score. */
  articleRank: number;
  /** Number of distinct seeds connected to this candidate. */
  seedOverlap: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const researchPaperSignalsProperties: s.Shape<ResearchPaperSignals> = {
  structural: s.float64(),
  semantic: s.float64(),
  articleRank: s.float64(),
  seedOverlap: s.int(),
};

export const researchPaperSignalsInternalSchema: Schema<ResearchPaperSignals> =
  s.object<ResearchPaperSignals>(researchPaperSignalsProperties, { additionalProperties: s.json() });

export const researchPaperSignalsSchema: Schema<ResearchPaperSignals> = s.lazySchema(() =>
  s.object<ResearchPaperSignals>(
    {
      ...researchPaperSignalsProperties,
      seedOverlap: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
