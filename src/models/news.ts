import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type42Schema, type Type42 } from "./type42.js";

export type News = {
  type: Type42;
};

export const newsSchema: Schema<News> = s.object<News>({
  type: type42Schema,
});
