import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Primary button styles. */
export type ButtonPrimary = {
  background?: string;
  textColor?: string;
  borderRadius?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const buttonPrimarySchema: Schema<ButtonPrimary> = s.object<ButtonPrimary>(
  {
    background: s.optional(s.string()),
    textColor: s.optional(s.string()),
    borderRadius: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
