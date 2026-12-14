import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeNewsSchema, type TypeNews } from "./type-news.js";

export type News = {
  type: TypeNews;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const newsSchema: Schema<News> = s.object<News>(
  {
    type: typeNewsSchema,
  },
  { additionalProperties: s.json() },
);
