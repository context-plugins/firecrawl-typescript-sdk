import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { period1Schema, type Period1 } from "./period1.js";

export type TeamTokenUsageHistoricalResponse = {
  success?: boolean;
  periods?: Period1[];
};

export const teamTokenUsageHistoricalResponseSchema: Schema<TeamTokenUsageHistoricalResponse> =
  s.object<TeamTokenUsageHistoricalResponse>({
    success: s.optional(s.boolean()),
    periods: s.optional(s.array(s.lazy(() => period1Schema))),
  });
