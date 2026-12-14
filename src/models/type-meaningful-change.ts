import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeMeaningfulChange = {
  Added: "added",
  Removed: "removed",
  Changed: "changed",
} as const;
export type TypeMeaningfulChange =
  | (typeof TypeMeaningfulChange)[keyof typeof TypeMeaningfulChange]
  | (string & {});

export const typeMeaningfulChangeSchema: EnumSchema<TypeMeaningfulChange> =
  s.enumOf<TypeMeaningfulChange>(TypeMeaningfulChange);
