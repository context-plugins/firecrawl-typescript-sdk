import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  researchPaperMetadataResponseSchema,
  type ResearchPaperMetadataResponse,
} from "../research-paper-metadata-response.js";
import {
  researchReadPaperResponseSchema,
  type ResearchReadPaperResponse,
} from "../research-read-paper-response.js";

export type SearchResearchPapersResponse = ResearchReadPaperResponse | ResearchPaperMetadataResponse;

export const searchResearchPapersResponseSchema: Schema<SearchResearchPapersResponse> =
  s.of<SearchResearchPapersResponse>(
    s.union([
      s.lazy(() => researchReadPaperResponseSchema),
      s.lazy(() => researchPaperMetadataResponseSchema),
    ]),
  );
