import { s, type Schema } from "../core/index.js";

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
