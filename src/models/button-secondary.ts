import { s, type Schema } from "../core/index.js";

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
