import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTeamActivityResponseSchema,
  type DataTeamActivityResponse,
} from "./data-team-activity-response.js";

export type TeamActivityResponse = {
  success?: boolean;
  data?: DataTeamActivityResponse[];
  /** Cursor to use for the next page. Null if there are no more results. */
  cursor?: string | null;
  /** Whether there are more results available */
  hasMore?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamActivityResponseSchema: Schema<TeamActivityResponse> = s.object<TeamActivityResponse>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.array(s.lazy(() => dataTeamActivityResponseSchema))),
    cursor: s.optionalNullable(s.string()),
    hasMore: s.optional(s.boolean()),
    _keysMap: {
      hasMore: "has_more",
    },
  },
  { additionalProperties: s.json() },
);
