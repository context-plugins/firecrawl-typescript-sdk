import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ExtractResponse = {
  success?: boolean;
  id?: string;
  invalidUrLs?: string[] | null;
};

export const extractResponseSchema: Schema<ExtractResponse> = s.object<ExtractResponse>({
  success: s.optional(s.boolean()),
  id: s.optional(s.string()),
  invalidUrLs: s.optionalNullable(s.array(s.string())),
  _keysMap: {
    invalidUrLs: "invalidURLs",
  },
});
