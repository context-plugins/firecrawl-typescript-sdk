import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The model to use for the agent task. spark-1-mini (default) is 60% cheaper, spark-1-pro offers
 * higher accuracy for complex tasks
 */
export const Model = {
  Spark1Mini: "spark-1-mini",
  Spark1Pro: "spark-1-pro",
} as const;
export type Model = (typeof Model)[keyof typeof Model] | (string & {});

export const modelSchema: EnumSchema<Model> = s.enumOf<Model>(Model);
