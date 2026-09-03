import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { data7Schema, type Data7 } from "./data7.js";

export type TeamActivityResponse = {
  success?: boolean;
  data?: Data7[];
  cursor?: string | null;
  hasMore?: boolean;
};

export const teamActivityResponseSchema: Schema<TeamActivityResponse> = s.object<TeamActivityResponse>({
  success: s.optional(s.boolean()),
  data: s.optional(s.array(s.lazy(() => data7Schema))),
  cursor: s.optionalNullable(s.string()),
  hasMore: s.optional(s.boolean()),
  _keysMap: {
    hasMore: "has_more",
  },
});
