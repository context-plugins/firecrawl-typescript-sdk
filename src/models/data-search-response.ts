import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imagesDataSchema, type ImagesData } from "./images-data.js";
import { newsDataSchema, type NewsData } from "./news-data.js";
import { webDataSchema, type WebData } from "./web-data.js";

/**
 * The search results. The arrays available will depend on the sources you specified in the request.
 * By default, the `web` array will be returned.
 */
export type DataSearchResponse = {
  web?: WebData[];
  images?: ImagesData[];
  news?: NewsData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSearchResponseSchema: Schema<DataSearchResponse> = s.object<DataSearchResponse>(
  {
    web: s.optional(s.array(s.lazy(() => webDataSchema))),
    images: s.optional(s.array(s.lazy(() => imagesDataSchema))),
    news: s.optional(s.array(s.lazy(() => newsDataSchema))),
  },
  { additionalProperties: s.json() },
);
