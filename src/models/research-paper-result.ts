import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { researchPaperSignalsSchema, type ResearchPaperSignals } from "./research-paper-signals.js";

export type ResearchPaperResult = {
  /** Canonical paper id, or web:<url> for SERP-discovered display results. */
  paperId: string;
  /** Preferred cite/fetch id such as arxiv:<id>, pmid:<id>, pmcid:<id>, or doi:<id>. */
  primaryId: string;
  /** Source identifiers grouped by namespace. */
  ids?: Record<string, Record<string, unknown>>;
  title: string;
  abstract: string;
  score: number;
  signals?: ResearchPaperSignals;
};

export const researchPaperResultSchema: Schema<ResearchPaperResult> = s.object<ResearchPaperResult>({
  paperId: s.string(),
  primaryId: s.string(),
  ids: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
  title: s.string(),
  abstract: s.string(),
  score: s.float64(),
  signals: s.optional(s.lazy(() => researchPaperSignalsSchema)),
});
