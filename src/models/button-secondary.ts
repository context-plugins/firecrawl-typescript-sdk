import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Secondary button styles. */
export type ButtonSecondary = {
  background?: string;
  textColor?: string;
  borderColor?: string;
  borderRadius?: string;
};

export const buttonSecondarySchema: Schema<ButtonSecondary> = s.object<ButtonSecondary>({
  background: s.optional(s.string()),
  textColor: s.optional(s.string()),
  borderColor: s.optional(s.string()),
  borderRadius: s.optional(s.string()),
});
