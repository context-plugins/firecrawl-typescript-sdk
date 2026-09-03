import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Readme = {
  Ok: "ok",
  Degraded: "degraded",
  Unavailable: "unavailable",
  Skipped: "skipped",
} as const;
export type Readme = (typeof Readme)[keyof typeof Readme] | (string & {});

export const readmeSchema: EnumSchema<Readme> = s.enumOf<Readme>(Readme);
