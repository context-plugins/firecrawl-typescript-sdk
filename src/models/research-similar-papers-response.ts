import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  researchPaperResultInternalSchema,
  researchPaperResultSchema,
  type ResearchPaperResult,
} from "./research-paper-result.js";

export type ResearchSimilarPapersResponse = {
  success: boolean;
  results: ResearchPaperResult[];
  poolSize: number;
  truncated: boolean;
  note?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const researchSimilarPapersResponseProperties: s.Shape<ResearchSimilarPapersResponse> = {
  success: s.boolean(),
  results: s.array(s.lazy(() => researchPaperResultInternalSchema)),
  poolSize: s.int(),
  truncated: s.boolean(),
  note: s.optionalNullable(s.string()),
};

export const researchSimilarPapersResponseInternalSchema: Schema<ResearchSimilarPapersResponse> =
  s.object<ResearchSimilarPapersResponse>(researchSimilarPapersResponseProperties, {
    additionalProperties: s.json(),
  });

export const researchSimilarPapersResponseSchema: Schema<ResearchSimilarPapersResponse> = s.lazySchema(() =>
  s.object<ResearchSimilarPapersResponse>(
    {
      ...researchSimilarPapersResponseProperties,
      results: s.array(s.lazy(() => researchPaperResultSchema)),
      poolSize: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
