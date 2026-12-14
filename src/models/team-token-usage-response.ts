import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTeamTokenUsageResponseSchema,
  type DataTeamTokenUsageResponse,
} from "./data-team-token-usage-response.js";

export type TeamTokenUsageResponse = {
  success?: boolean;
  data?: DataTeamTokenUsageResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamTokenUsageResponseSchema: Schema<TeamTokenUsageResponse> = s.object<TeamTokenUsageResponse>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => dataTeamTokenUsageResponseSchema)),
  },
  { additionalProperties: s.json() },
);
