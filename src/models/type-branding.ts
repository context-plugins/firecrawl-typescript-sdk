import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeBranding = {
  Branding: "branding",
} as const;
export type TypeBranding = (typeof TypeBranding)[keyof typeof TypeBranding] | (string & {});

export const typeBrandingSchema: EnumSchema<TypeBranding> = s.enumOf<TypeBranding>(TypeBranding);
