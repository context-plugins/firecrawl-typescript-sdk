import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeSearchTarget = {
  Search: "search",
} as const;
export type TypeSearchTarget = (typeof TypeSearchTarget)[keyof typeof TypeSearchTarget] | (string & {});

export const typeSearchTargetSchema: EnumSchema<TypeSearchTarget> =
  s.enumOf<TypeSearchTarget>(TypeSearchTarget);
