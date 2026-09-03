import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type News = {
  type: "news";
};

export const newsSchema: Schema<News> = s.object<News>({
  type: s.literal("news"),
});
