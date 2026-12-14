import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeChangeTracking = {
  ChangeTracking: "changeTracking",
} as const;
export type TypeChangeTracking = (typeof TypeChangeTracking)[keyof typeof TypeChangeTracking] | (string & {});

export const typeChangeTrackingSchema: EnumSchema<TypeChangeTracking> =
  s.enumOf<TypeChangeTracking>(TypeChangeTracking);
