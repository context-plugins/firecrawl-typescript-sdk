import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  researchPaperResultInternalSchema,
  researchPaperResultSchema,
  type ResearchPaperResult,
} from "./research-paper-result.js";

export type ResearchSearchPapersResponse = {
  success: boolean;
  results: ResearchPaperResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const researchSearchPapersResponseProperties: s.Shape<ResearchSearchPapersResponse> = {
  success: s.boolean(),
  results: s.array(s.lazy(() => researchPaperResultInternalSchema)),
};

export const researchSearchPapersResponseInternalSchema: Schema<ResearchSearchPapersResponse> =
  s.object<ResearchSearchPapersResponse>(researchSearchPapersResponseProperties, {
    additionalProperties: s.json(),
  });

export const researchSearchPapersResponseSchema: Schema<ResearchSearchPapersResponse> = s.lazySchema(() =>
  s.object<ResearchSearchPapersResponse>(
    {
      ...researchSearchPapersResponseProperties,
      results: s.array(s.lazy(() => researchPaperResultSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
