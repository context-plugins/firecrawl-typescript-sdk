import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { metadata1Schema, type Metadata1 } from "./metadata1.js";

export type Data2 = {
  markdown?: string;
  html?: string | null;
  rawHtml?: string | null;
  links?: string[];
  screenshot?: string | null;
  metadata?: Metadata1;
};

export const data2Schema: Schema<Data2> = s.object<Data2>({
  markdown: s.optional(s.string()),
  html: s.optionalNullable(s.string()),
  rawHtml: s.optionalNullable(s.string()),
  links: s.optional(s.array(s.string())),
  screenshot: s.optionalNullable(s.string()),
  metadata: s.optional(s.lazy(() => metadata1Schema)),
});
