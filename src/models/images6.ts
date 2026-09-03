import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Images6 = {
  title?: string;
  imageUrl?: string;
  imageWidth?: number;
  imageHeight?: number;
  url?: string;
  position?: number;
};

export const images6Schema: Schema<Images6> = s.object<Images6>({
  title: s.optional(s.string()),
  imageUrl: s.optional(s.string()),
  imageWidth: s.optional(s.number()),
  imageHeight: s.optional(s.number()),
  url: s.optional(s.string()),
  position: s.optional(s.number()),
});
