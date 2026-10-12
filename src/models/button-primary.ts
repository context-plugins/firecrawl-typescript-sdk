import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Primary button styles. */
export type ButtonPrimary = {
  background?: string;
  textColor?: string;
  borderRadius?: string;
};

export const buttonPrimarySchema: Schema<ButtonPrimary> = s.object<ButtonPrimary>({
  background: s.optional(s.string()),
  textColor: s.optional(s.string()),
  borderRadius: s.optional(s.string()),
});
