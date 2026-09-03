import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Colors = {
  primary?: string;
  secondary?: string;
  accent?: string;
  background?: string;
  textPrimary?: string;
  textSecondary?: string;
  link?: string;
  success?: string;
  warning?: string;
  error?: string;
};

export const colorsSchema: Schema<Colors> = s.object<Colors>({
  primary: s.optional(s.string()),
  secondary: s.optional(s.string()),
  accent: s.optional(s.string()),
  background: s.optional(s.string()),
  textPrimary: s.optional(s.string()),
  textSecondary: s.optional(s.string()),
  link: s.optional(s.string()),
  success: s.optional(s.string()),
  warning: s.optional(s.string()),
  error: s.optional(s.string()),
});
