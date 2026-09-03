import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Enterprise = {
  Anon: "anon",
  Zdr: "zdr",
} as const;
export type Enterprise = (typeof Enterprise)[keyof typeof Enterprise] | (string & {});

export const enterpriseSchema: EnumSchema<Enterprise> = s.enumOf<Enterprise>(Enterprise);
