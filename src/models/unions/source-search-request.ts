import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { imagesSchema, type Images } from "../images.js";
import { newsSchema, type News } from "../news.js";
import { webSchema, type Web } from "../web.js";

export type SourceSearchRequest = Web | Images | News;

export const sourceSearchRequestSchema: Schema<SourceSearchRequest> = s.of<SourceSearchRequest>(
  s.union([s.lazy(() => webSchema), s.lazy(() => imagesSchema), s.lazy(() => newsSchema)]),
);
