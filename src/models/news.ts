import { s, type Schema } from "../core/index.js";
import { type42Schema, type Type42 } from "./type42.js";

export type News = {
  type: Type42;
};

export const newsSchema: Schema<News> = s.object<News>({
  type: type42Schema,
});
