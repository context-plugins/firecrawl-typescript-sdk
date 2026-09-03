import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Doc = {
  Ok: "ok",
  Degraded: "degraded",
  Unavailable: "unavailable",
  Skipped: "skipped",
} as const;
export type Doc = (typeof Doc)[keyof typeof Doc] | (string & {});

export const docSchema: EnumSchema<Doc> = s.enumOf<Doc>(Doc);
