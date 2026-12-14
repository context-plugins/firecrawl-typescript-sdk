import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTeamCreditUsageResponseSchema,
  type DataTeamCreditUsageResponse,
} from "./data-team-credit-usage-response.js";

export type TeamCreditUsageResponse = {
  success?: boolean;
  data?: DataTeamCreditUsageResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamCreditUsageResponseSchema: Schema<TeamCreditUsageResponse> =
  s.object<TeamCreditUsageResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataTeamCreditUsageResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
