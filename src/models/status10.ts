import { s, type EnumSchema } from "../core/index.js";

export const Status10 = {
  Active: "active",
  Destroyed: "destroyed",
} as const;
export type Status10 = (typeof Status10)[keyof typeof Status10] | (string & {});

export const status10Schema: EnumSchema<Status10> = s.enumOf<Status10>(Status10);
