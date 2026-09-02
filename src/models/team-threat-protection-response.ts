import { s, type Schema } from "../core/index.js";
import { data9Schema, type Data9 } from "./data9.js";

export type TeamThreatProtectionResponse = {
  success?: boolean;
  data?: Data9;
};

export const teamThreatProtectionResponseSchema: Schema<TeamThreatProtectionResponse> =
  s.object<TeamThreatProtectionResponse>({
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => data9Schema)),
  });
