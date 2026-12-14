import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeVideo = {
  Video: "video",
} as const;
export type TypeVideo = (typeof TypeVideo)[keyof typeof TypeVideo] | (string & {});

export const typeVideoSchema: EnumSchema<TypeVideo> = s.enumOf<TypeVideo>(TypeVideo);
