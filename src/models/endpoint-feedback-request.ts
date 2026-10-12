import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";
import { missingContentSchema, type MissingContent } from "./missing-content.js";
import { ratingSchema, type Rating } from "./rating.js";
import { valuableSourceSchema, type ValuableSource } from "./valuable-source.js";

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
};

export const endpointFeedbackRequestSchema: Schema<EndpointFeedbackRequest> =
  s.object<EndpointFeedbackRequest>({
    rating: ratingSchema,
    valuableSources: s.optional(s.array(s.lazy(() => valuableSourceSchema))),
    missingContent: s.optional(s.array(s.lazy(() => missingContentSchema))),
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
  });
