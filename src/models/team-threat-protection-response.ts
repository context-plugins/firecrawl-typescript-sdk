import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTeamThreatProtectionResponseInternalSchema,
  dataTeamThreatProtectionResponseSchema,
  type DataTeamThreatProtectionResponse,
} from "./data-team-threat-protection-response.js";

export type TeamThreatProtectionResponse = {
  success?: boolean;
  data?: DataTeamThreatProtectionResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const teamThreatProtectionResponseProperties: s.Shape<TeamThreatProtectionResponse> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => dataTeamThreatProtectionResponseInternalSchema)),
};

export const teamThreatProtectionResponseInternalSchema: Schema<TeamThreatProtectionResponse> =
  s.object<TeamThreatProtectionResponse>(teamThreatProtectionResponseProperties, {
    additionalProperties: s.json(),
  });

export const teamThreatProtectionResponseSchema: Schema<TeamThreatProtectionResponse> = s.lazySchema(() =>
  s.object<TeamThreatProtectionResponse>(
    {
      ...teamThreatProtectionResponseProperties,
      data: s.optional(s.lazy(() => dataTeamThreatProtectionResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
