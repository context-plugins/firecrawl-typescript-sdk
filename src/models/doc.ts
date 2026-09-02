import { s, type EnumSchema } from "../core/index.js";

export const Doc = {
  Ok: "ok",
  Degraded: "degraded",
  Unavailable: "unavailable",
  Skipped: "skipped",
} as const;
export type Doc = (typeof Doc)[keyof typeof Doc] | (string & {});

export const docSchema: EnumSchema<Doc> = s.enumOf<Doc>(Doc);
