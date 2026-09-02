import { s, type Schema } from "../core/index.js";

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
