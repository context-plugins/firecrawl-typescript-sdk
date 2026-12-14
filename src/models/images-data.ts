import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImagesData = {
  /** Title from search result */
  title?: string;
  /** URL of the image */
  imageUrl?: string;
  /** Width of the image */
  imageWidth?: number;
  /** Height of the image */
  imageHeight?: number;
  /** URL of the search result */
  url?: string;
  /** Position of the search result */
  position?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imagesDataSchema: Schema<ImagesData> = s.object<ImagesData>(
  {
    title: s.optional(s.string()),
    imageUrl: s.optional(s.string()),
    imageWidth: s.optional(s.int()),
    imageHeight: s.optional(s.int()),
    url: s.optional(s.string()),
    position: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
