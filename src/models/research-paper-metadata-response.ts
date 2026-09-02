import { s, type Schema } from "../core/index.js";
import { researchPaperMetadataSchema, type ResearchPaperMetadata } from "./research-paper-metadata.js";

export type ResearchPaperMetadataResponse = {
  success: boolean;
  paper: ResearchPaperMetadata;
};

export const researchPaperMetadataResponseSchema: Schema<ResearchPaperMetadataResponse> =
  s.object<ResearchPaperMetadataResponse>({
    success: s.boolean(),
    paper: researchPaperMetadataSchema,
  });
