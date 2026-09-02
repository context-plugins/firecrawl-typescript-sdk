import { s, type Schema } from "../core/index.js";
import { data6Schema, type Data6 } from "./data6.js";

export type TeamTokenUsageResponse = {
  success?: boolean;
  data?: Data6;
};

export const teamTokenUsageResponseSchema: Schema<TeamTokenUsageResponse> = s.object<TeamTokenUsageResponse>({
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => data6Schema)),
});
