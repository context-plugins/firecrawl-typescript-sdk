import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type14Schema, type Type14 } from "./type14.js";

export type Video = {
  type: Type14;
};

export const videoSchema: Schema<Video> = s.object<Video>({
  type: type14Schema,
});
