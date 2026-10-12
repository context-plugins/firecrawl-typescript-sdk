import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { missingContentSchema, type MissingContent } from "./missing-content.js";
import { ratingSchema, type Rating } from "./rating.js";
import { valuableSourceSchema, type ValuableSource } from "./valuable-source.js";

/**
 * For 'good', include valuableSources. For 'partial', include valuableSources or missingContent.
 * For 'bad', include missingContent or querySuggestions.
 */
export type SearchFeedbackRequest = {
  rating: Rating;
  valuableSources?: ValuableSource[];
  missingContent?: MissingContent[];
  querySuggestions?: string;
  /** @default "api" */
  origin?: string;
  integration?: string | null;
};

export const searchFeedbackRequestSchema: Schema<SearchFeedbackRequest> = s.object<SearchFeedbackRequest>({
  rating: ratingSchema,
  valuableSources: s.optional(s.array(s.lazy(() => valuableSourceSchema))),
  missingContent: s.optional(s.array(s.lazy(() => missingContentSchema))),
  querySuggestions: s.optional(s.string()),
  origin: s.defaulted(s.string(), "api"),
  integration: s.optionalNullable(s.string()),
});
