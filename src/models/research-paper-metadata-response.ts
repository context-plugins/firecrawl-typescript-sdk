import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { researchPaperMetadataSchema, type ResearchPaperMetadata } from "./research-paper-metadata.js";

export type ResearchPaperMetadataResponse = {
  success: boolean;
  paper: ResearchPaperMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const researchPaperMetadataResponseSchema: Schema<ResearchPaperMetadataResponse> =
  s.object<ResearchPaperMetadataResponse>(
    {
      success: s.boolean(),
      paper: researchPaperMetadataSchema,
    },
    { additionalProperties: s.json() },
  );
