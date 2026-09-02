import { s, type Schema } from "../../core/index.js";
import {
  researchPaperMetadataResponseSchema,
  type ResearchPaperMetadataResponse,
} from "../research-paper-metadata-response.js";
import {
  researchReadPaperResponseSchema,
  type ResearchReadPaperResponse,
} from "../research-read-paper-response.js";

export type SearchResearchPapersResponse = ResearchPaperMetadataResponse | ResearchReadPaperResponse;

export const searchResearchPapersResponseSchema: Schema<SearchResearchPapersResponse> =
  s.of<SearchResearchPapersResponse>(
    s.union([
      s.lazy(() => researchPaperMetadataResponseSchema),
      s.lazy(() => researchReadPaperResponseSchema),
    ]),
  );
