import { s, type EnumSchema } from "../core/index.js";

export const Enterprise = {
  Anon: "anon",
  Zdr: "zdr",
} as const;
export type Enterprise = (typeof Enterprise)[keyof typeof Enterprise] | (string & {});

export const enterpriseSchema: EnumSchema<Enterprise> = s.enumOf<Enterprise>(Enterprise);
