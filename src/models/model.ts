import { s, type EnumSchema } from "../core/index.js";

export const Model = {
  Spark1Mini: "spark-1-mini",
  Spark1Pro: "spark-1-pro",
} as const;
export type Model = (typeof Model)[keyof typeof Model] | (string & {});

export const modelSchema: EnumSchema<Model> = s.enumOf<Model>(Model);
