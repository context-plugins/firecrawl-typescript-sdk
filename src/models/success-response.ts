import { s, type Schema } from "../core/index.js";

export type SuccessResponse = {
  success?: boolean;
};

export const successResponseSchema: Schema<SuccessResponse> = s.object<SuccessResponse>({
  success: s.optional(s.boolean()),
});
