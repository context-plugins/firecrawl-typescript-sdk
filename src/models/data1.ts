import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { actionsSchema, type Actions } from "./actions.js";
import { branding1Schema, type Branding1 } from "./branding1.js";
import { changeTracking1Schema, type ChangeTracking1 } from "./change-tracking1.js";
import { menu1Schema, type Menu1 } from "./menu1.js";
import { metadataSchema, type Metadata } from "./metadata.js";
import { product1Schema, type Product1 } from "./product1.js";

export type Data1 = {
  markdown?: string;
  summary?: string | null;
  html?: string | null;
  rawHtml?: string | null;
  screenshot?: string | null;
  audio?: string | null;
  video?: string | null;
  answer?: string | null;
  highlights?: string | null;
  links?: string[];
  actions?: Actions | null;
  metadata?: Metadata;
  warning?: string | null;
  changeTracking?: ChangeTracking1 | null;
  branding?: Branding1 | null;
  product?: Product1 | null;
  menu?: Menu1 | null;
};

export const data1Schema: Schema<Data1> = s.object<Data1>({
  markdown: s.optional(s.string()),
  summary: s.optionalNullable(s.string()),
  html: s.optionalNullable(s.string()),
  rawHtml: s.optionalNullable(s.string()),
  screenshot: s.optionalNullable(s.string()),
  audio: s.optionalNullable(s.string()),
  video: s.optionalNullable(s.string()),
  answer: s.optionalNullable(s.string()),
  highlights: s.optionalNullable(s.string()),
  links: s.optional(s.array(s.string())),
  actions: s.optionalNullable(s.lazy(() => actionsSchema)),
  metadata: s.optional(s.lazy(() => metadataSchema)),
  warning: s.optionalNullable(s.string()),
  changeTracking: s.optionalNullable(s.lazy(() => changeTracking1Schema)),
  branding: s.optionalNullable(s.lazy(() => branding1Schema)),
  product: s.optionalNullable(s.lazy(() => product1Schema)),
  menu: s.optionalNullable(s.lazy(() => menu1Schema)),
});
