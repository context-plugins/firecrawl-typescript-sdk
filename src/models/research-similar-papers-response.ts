import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { researchPaperResultSchema, type ResearchPaperResult } from "./research-paper-result.js";

export type ResearchSimilarPapersResponse = {
  success: boolean;
  results: ResearchPaperResult[];
  poolSize: number;
  truncated: boolean;
  note?: string | null;
};

export const researchSimilarPapersResponseSchema: Schema<ResearchSimilarPapersResponse> =
  s.object<ResearchSimilarPapersResponse>({
    success: s.boolean(),
    results: s.array(s.lazy(() => researchPaperResultSchema)),
    poolSize: s.number(),
    truncated: s.boolean(),
    note: s.optionalNullable(s.string()),
  });
