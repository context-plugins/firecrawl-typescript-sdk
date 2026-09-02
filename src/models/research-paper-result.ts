import { s, type Schema } from "../core/index.js";
import { researchPaperSignalsSchema, type ResearchPaperSignals } from "./research-paper-signals.js";

export type ResearchPaperResult = {
  paperId: string;
  primaryId: string;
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
  score: s.number(),
  signals: s.optional(s.lazy(() => researchPaperSignalsSchema)),
});
