import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Model preset used for the agent run */
export const Model1 = {
  Spark1Pro: "spark-1-pro",
  Spark1Mini: "spark-1-mini",
} as const;
export type Model1 = (typeof Model1)[keyof typeof Model1] | (string & {});

export const model1Schema: EnumSchema<Model1> = s.enumOf<Model1>(Model1);
