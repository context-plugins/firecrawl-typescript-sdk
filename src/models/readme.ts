import { s, type EnumSchema } from "../core/index.js";

export const Readme = {
  Ok: "ok",
  Degraded: "degraded",
  Unavailable: "unavailable",
  Skipped: "skipped",
} as const;
export type Readme = (typeof Readme)[keyof typeof Readme] | (string & {});

export const readmeSchema: EnumSchema<Readme> = s.enumOf<Readme>(Readme);
