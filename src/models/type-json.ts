import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeJson = {
  Json: "json",
} as const;
export type TypeJson = (typeof TypeJson)[keyof typeof TypeJson] | (string & {});

export const typeJsonSchema: EnumSchema<TypeJson> = s.enumOf<TypeJson>(TypeJson);
