import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  missingContentInternalSchema,
  missingContentSchema,
  type MissingContent,
} from "./missing-content.js";
import { ratingSchema, type Rating } from "./rating.js";
import {
  valuableSourceInternalSchema,
  valuableSourceSchema,
  type ValuableSource,
} from "./valuable-source.js";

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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const searchFeedbackRequestProperties: s.Shape<SearchFeedbackRequest> = {
  rating: ratingSchema,
  valuableSources: s.optional(s.array(s.lazy(() => valuableSourceInternalSchema))),
  missingContent: s.optional(s.array(s.lazy(() => missingContentInternalSchema))),
  querySuggestions: s.optional(s.string()),
  origin: s.defaulted(s.string(), "api"),
  integration: s.optionalNullable(s.string()),
};

export const searchFeedbackRequestInternalSchema: Schema<SearchFeedbackRequest> =
  s.object<SearchFeedbackRequest>(searchFeedbackRequestProperties, { additionalProperties: s.json() });

export const searchFeedbackRequestSchema: Schema<SearchFeedbackRequest> = s.lazySchema(() =>
  s.object<SearchFeedbackRequest>(
    {
      ...searchFeedbackRequestProperties,
      valuableSources: s.optional(s.array(s.lazy(() => valuableSourceSchema)).check(s.maxLength(50))),
      missingContent: s.optional(s.array(s.lazy(() => missingContentSchema)).check(s.maxLength(20))),
      querySuggestions: s.optional(s.string().check(s.maxLength(2000))),
    },
    { additionalProperties: s.json() },
  ),
);
