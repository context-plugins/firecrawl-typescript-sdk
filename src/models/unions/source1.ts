import { s, type Schema } from "../../core/index.js";
import { imagesSchema, type Images } from "../images.js";
import { newsSchema, type News } from "../news.js";
import { webSchema, type Web } from "../web.js";

export type Source1 = Web | Images | News;

export const source1Schema: Schema<Source1> = s.of<Source1>(
  s.union([s.lazy(() => webSchema), s.lazy(() => imagesSchema), s.lazy(() => newsSchema)]),
);
