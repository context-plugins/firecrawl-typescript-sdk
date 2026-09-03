import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { metadata3Schema, type Metadata3 } from "./metadata3.js";

export type News1 = {
  title?: string;
  snippet?: string;
  url?: string;
  date?: string;
  imageUrl?: string;
  position?: number;
  markdown?: string | null;
  html?: string | null;
  rawHtml?: string | null;
  links?: string[];
  screenshot?: string | null;
  audio?: string | null;
  video?: string | null;
  metadata?: Metadata3;
};

export const news1Schema: Schema<News1> = s.object<News1>({
  title: s.optional(s.string()),
  snippet: s.optional(s.string()),
  url: s.optional(s.string()),
  date: s.optional(s.string()),
  imageUrl: s.optional(s.string()),
  position: s.optional(s.number()),
  markdown: s.optionalNullable(s.string()),
  html: s.optionalNullable(s.string()),
  rawHtml: s.optionalNullable(s.string()),
  links: s.optional(s.array(s.string())),
  screenshot: s.optionalNullable(s.string()),
  audio: s.optionalNullable(s.string()),
  video: s.optionalNullable(s.string()),
  metadata: s.optional(s.lazy(() => metadata3Schema)),
});
