import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeVideoSchema, type TypeVideo } from "./type-video.js";

/** Extract best-quality video from supported video URLs, e.g. YouTube. Returns a signed GCS URL. */
export type Video = {
  type: TypeVideo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoSchema: Schema<Video> = s.object<Video>(
  {
    type: typeVideoSchema,
  },
  { additionalProperties: s.json() },
);
