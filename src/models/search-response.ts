import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { data8Schema, type Data8 } from "./data8.js";

export type SearchResponse = {
  success?: boolean;
  data?: Data8;
  warning?: string | null;
  id?: string;
  creditsUsed?: number;
};

export const searchResponseSchema: Schema<SearchResponse> = s.object<SearchResponse>({
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => data8Schema)),
  warning: s.optionalNullable(s.string()),
  id: s.optional(s.string()),
  creditsUsed: s.optional(s.number()),
});
