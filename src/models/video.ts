import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Video = {
  type: "video";
};

export const videoSchema: Schema<Video> = s.object<Video>({
  type: s.literal("video"),
});
