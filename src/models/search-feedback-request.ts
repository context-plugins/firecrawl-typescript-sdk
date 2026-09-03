import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { missingContentSchema, type MissingContent } from "./missing-content.js";
import { ratingSchema, type Rating } from "./rating.js";
import { valuableSourceSchema, type ValuableSource } from "./valuable-source.js";

export type SearchFeedbackRequest = {
  rating: Rating;
  valuableSources?: ValuableSource[];
  missingContent?: MissingContent[];
  querySuggestions?: string;
  origin?: string;
  integration?: string | null;
};

export const searchFeedbackRequestSchema: Schema<SearchFeedbackRequest> = s.object<SearchFeedbackRequest>({
  rating: ratingSchema,
  valuableSources: s.optional(s.array(s.lazy(() => valuableSourceSchema))),
  missingContent: s.optional(s.array(s.lazy(() => missingContentSchema))),
  querySuggestions: s.optional(s.string()),
  origin: s.optional(s.string()),
  integration: s.optionalNullable(s.string()),
});
