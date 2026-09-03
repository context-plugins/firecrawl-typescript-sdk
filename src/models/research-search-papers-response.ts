import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { researchPaperResultSchema, type ResearchPaperResult } from "./research-paper-result.js";

export type ResearchSearchPapersResponse = {
  success: boolean;
  results: ResearchPaperResult[];
};

export const researchSearchPapersResponseSchema: Schema<ResearchSearchPapersResponse> =
  s.object<ResearchSearchPapersResponse>({
    success: s.boolean(),
    results: s.array(s.lazy(() => researchPaperResultSchema)),
  });
