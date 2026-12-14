import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeWeb = {
  Web: "web",
} as const;
export type TypeWeb = (typeof TypeWeb)[keyof typeof TypeWeb] | (string & {});

export const typeWebSchema: EnumSchema<TypeWeb> = s.enumOf<TypeWeb>(TypeWeb);
