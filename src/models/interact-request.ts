import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  profileInteractRequestInternalSchema,
  profileInteractRequestSchema,
  type ProfileInteractRequest,
} from "./profile-interact-request.js";

export type InteractRequest = {
  /** Total time-to-live in seconds for the interact session @default 300 */
  ttl?: number;
  /** Time in seconds before the session is destroyed due to inactivity */
  activityTtl?: number;
  /** Whether to stream a live view of the browser @default true */
  streamWebView?: boolean;
  /**
   * Enable persistent storage across interact sessions. Data saved in one session can be loaded in
   * a later session using the same name.
   */
  profile?: ProfileInteractRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const interactRequestProperties: s.Shape<InteractRequest> = {
  ttl: s.defaulted(s.int(), 300),
  activityTtl: s.optional(s.int()),
  streamWebView: s.defaulted(s.boolean(), true),
  profile: s.optional(s.lazy(() => profileInteractRequestInternalSchema)),
};

export const interactRequestInternalSchema: Schema<InteractRequest> = s.object<InteractRequest>(
  interactRequestProperties,
  { additionalProperties: s.json() },
);

export const interactRequestSchema: Schema<InteractRequest> = s.lazySchema(() =>
  s.object<InteractRequest>(
    {
      ...interactRequestProperties,
      ttl: s.defaulted(s.int().check(s.gte(30), s.lte(3600)), 300),
      activityTtl: s.optional(s.int().check(s.gte(10), s.lte(3600))),
      profile: s.optional(s.lazy(() => profileInteractRequestSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
