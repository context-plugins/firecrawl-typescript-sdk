import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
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
