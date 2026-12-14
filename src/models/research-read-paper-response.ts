import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { researchPaperMetadataSchema, type ResearchPaperMetadata } from "./research-paper-metadata.js";
import { researchPassageSchema, type ResearchPassage } from "./research-passage.js";

export type ResearchReadPaperResponse = {
  success: boolean;
  paper: ResearchPaperMetadata;
  paperId: string;
  query: string;
  passages: ResearchPassage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const researchReadPaperResponseSchema: Schema<ResearchReadPaperResponse> =
  s.object<ResearchReadPaperResponse>(
    {
      success: s.boolean(),
      paper: researchPaperMetadataSchema,
      paperId: s.string(),
      query: s.string(),
      passages: s.array(s.lazy(() => researchPassageSchema)),
    },
    { additionalProperties: s.json() },
  );
