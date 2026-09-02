import { s, type EnumSchema } from "../core/index.js";

export const Rating = {
  Good: "good",
  Partial: "partial",
  Bad: "bad",
} as const;
export type Rating = (typeof Rating)[keyof typeof Rating] | (string & {});

export const ratingSchema: EnumSchema<Rating> = s.enumOf<Rating>(Rating);
