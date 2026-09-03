import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { metadata3Schema, type Metadata3 } from "./metadata3.js";

export type Web1 = {
  title?: string;
  description?: string;
  url?: string;
  markdown?: string | null;
  html?: string | null;
  rawHtml?: string | null;
  links?: string[];
  screenshot?: string | null;
  audio?: string | null;
  video?: string | null;
  metadata?: Metadata3;
};

export const web1Schema: Schema<Web1> = s.object<Web1>({
  title: s.optional(s.string()),
  description: s.optional(s.string()),
  url: s.optional(s.string()),
  markdown: s.optionalNullable(s.string()),
  html: s.optionalNullable(s.string()),
  rawHtml: s.optionalNullable(s.string()),
  links: s.optional(s.array(s.string())),
  screenshot: s.optionalNullable(s.string()),
  audio: s.optionalNullable(s.string()),
  video: s.optionalNullable(s.string()),
  metadata: s.optional(s.lazy(() => metadata3Schema)),
});
