import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeLinks = {
  Links: "links",
} as const;
export type TypeLinks = (typeof TypeLinks)[keyof typeof TypeLinks] | (string & {});

export const typeLinksSchema: EnumSchema<TypeLinks> = s.enumOf<TypeLinks>(TypeLinks);
