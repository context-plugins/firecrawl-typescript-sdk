import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";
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

export type EndpointFeedbackRequest = {
  rating: Rating;
  valuableSources?: ValuableSource[];
  missingContent?: MissingContent[];
  querySuggestions?: string;
  /** @default "api" */
  origin?: string;
  integration?: string | null;
  endpoint: Endpoint;
  jobId: string;
  issues?: string[];
  tags?: string[];
  note?: string;
  url?: string;
  pageNumbers?: number[];
  /**
   * Small endpoint-specific metadata object. Must be 8KB or smaller; do not include full endpoint
   * results.
   */
  metadata?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const endpointFeedbackRequestProperties: s.Shape<EndpointFeedbackRequest> = {
  rating: ratingSchema,
  valuableSources: s.optional(s.array(s.lazy(() => valuableSourceInternalSchema))),
  missingContent: s.optional(s.array(s.lazy(() => missingContentInternalSchema))),
  querySuggestions: s.optional(s.string()),
  origin: s.defaulted(s.string(), "api"),
  integration: s.optionalNullable(s.string()),
  endpoint: endpointSchema,
  jobId: s.string(),
  issues: s.optional(s.array(s.string())),
  tags: s.optional(s.array(s.string())),
  note: s.optional(s.string()),
  url: s.optional(s.string()),
  pageNumbers: s.optional(s.array(s.int())),
  metadata: s.optional(s.record(s.string(), s.unknown())),
};

export const endpointFeedbackRequestInternalSchema: Schema<EndpointFeedbackRequest> =
  s.object<EndpointFeedbackRequest>(endpointFeedbackRequestProperties, { additionalProperties: s.json() });

export const endpointFeedbackRequestSchema: Schema<EndpointFeedbackRequest> = s.lazySchema(() =>
  s.object<EndpointFeedbackRequest>(
    {
      ...endpointFeedbackRequestProperties,
      valuableSources: s.optional(s.array(s.lazy(() => valuableSourceSchema)).check(s.maxLength(50))),
      missingContent: s.optional(s.array(s.lazy(() => missingContentSchema)).check(s.maxLength(20))),
      querySuggestions: s.optional(s.string().check(s.maxLength(2000))),
      issues: s.optional(
        s.array(s.string().check(s.maxLength(80), s.pattern("^[a-z0-9][a-z0-9_-]*$"))).check(s.maxLength(20)),
      ),
      tags: s.optional(
        s.array(s.string().check(s.maxLength(80), s.pattern("^[a-z0-9][a-z0-9_-]*$"))).check(s.maxLength(20)),
      ),
      note: s.optional(s.string().check(s.maxLength(4000))),
      url: s.optional(s.string().check(s.url())),
      pageNumbers: s.optional(s.array(s.int().check(s.gte(1))).check(s.maxLength(100))),
    },
    { additionalProperties: s.json() },
  ),
);
