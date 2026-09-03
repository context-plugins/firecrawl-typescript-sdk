import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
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
