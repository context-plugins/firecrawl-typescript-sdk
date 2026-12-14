import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Brand colors extracted from the page. */
export type Colors = {
  /** Primary brand color (hex). */
  primary?: string;
  /** Secondary brand color (hex). */
  secondary?: string;
  /** Accent color (hex). */
  accent?: string;
  /** Background color (hex). */
  background?: string;
  /** Primary text color (hex). */
  textPrimary?: string;
  /** Secondary text color (hex). */
  textSecondary?: string;
  /** Link color (hex). */
  link?: string;
  /** Success/positive color (hex). */
  success?: string;
  /** Warning color (hex). */
  warning?: string;
  /** Error/danger color (hex). */
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const colorsSchema: Schema<Colors> = s.object<Colors>(
  {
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
  },
  { additionalProperties: s.json() },
);
