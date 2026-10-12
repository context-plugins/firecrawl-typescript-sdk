import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { data8Schema, type Data8 } from "./data8.js";

export type SearchResponse = {
  success?: boolean;
  /**
   * The search results. The arrays available will depend on the sources you specified in the
   * request. By default, the `web` array will be returned.
   */
  data?: Data8;
  /** Warning message if any issues occurred */
  warning?: string | null;
  /** The ID of the search job */
  id?: string;
  /** The number of credits used for the search */
  creditsUsed?: number;
};

export const searchResponseSchema: Schema<SearchResponse> = s.object<SearchResponse>({
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => data8Schema)),
  warning: s.optionalNullable(s.string()),
  id: s.optional(s.string()),
  creditsUsed: s.optional(s.int()),
});
