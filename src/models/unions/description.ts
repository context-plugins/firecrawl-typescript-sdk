import { s, type Schema } from "../../core/index.js";

export type Description = string | string[];

export const descriptionSchema: Schema<Description> = s.of<Description>(
  s.union([s.string(), s.array(s.string())]),
);
