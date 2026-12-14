import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeBrandingSchema, type TypeBranding } from "./type-branding.js";

export type Branding = {
  type: TypeBranding;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const brandingSchema: Schema<Branding> = s.object<Branding>(
  {
    type: typeBrandingSchema,
  },
  { additionalProperties: s.json() },
);
