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
  /** Summary of the page if `summary` is in `formats` */
  summary?: string | null;
  /**
   * Cleaned HTML of the page if `html` is in `formats`. Removes `<script>`, `<style>`,
   * `<noscript>`, `<meta>`, and `<head>` tags; converts relative URLs to absolute; resolves
   * responsive image `srcset` to the largest version. Respects `onlyMainContent`, `includeTags`,
   * and `excludeTags` filters.
   */
  html?: string | null;
  /**
   * The exact, unmodified HTML as received from the page if `rawHtml` is in `formats`. No cleaning
   * or filtering is applied.
   */
  rawHtml?: string | null;
  /**
   * Screenshot of the page if `screenshot` is in `formats`. Screenshots expire after 24 hours and
   * can no longer be downloaded.
   */
  screenshot?: string | null;
  /**
   * Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires
   * after 1 hour.
   */
  audio?: string | null;
  /**
   * Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after
   * 1 hour.
   */
  video?: string | null;
  /**
   * Natural-language answer to the question supplied via the `question` format. Only present if a
   * `question` format object was included in `formats`.
   */
  answer?: string | null;
  /**
   * Relevant source text selected by the `highlights` format. Only present if a `highlights` format
   * object was included in `formats`.
   */
  highlights?: string | null;
  /** List of links on the page if `links` is in `formats` */
  links?: string[];
  /**
   * Results of the actions specified in the `actions` parameter. Only present if the `actions`
   * parameter was provided in the request
   */
  actions?: Actions | null;
  metadata?: Metadata;
  /**
   * Can be displayed when using LLM Extraction. Warning message will let you know any issues with
   * the extraction.
   */
  warning?: string | null;
  /**
   * Change tracking information if `changeTracking` is in `formats`. Only present when the
   * `changeTracking` format is requested.
   */
  changeTracking?: ChangeTracking1 | null;
  /**
   * Branding information extracted from the page if `branding` is in `formats`. Includes colors,
   * fonts, typography, spacing, components, and more.
   */
  branding?: Branding1 | null;
  /**
   * Product information extracted from the page if `product` is in `formats`. Includes title,
   * brand, category, description, and variants. Pricing, availability, and images live on each
   * variant.
   */
  product?: Product1 | null;
  /**
   * Menu information extracted from the page if `menu` is in `formats`. Includes the merchant,
   * currency, and a list of sections, where each section carries items with description, images,
   * price, availability, dietary tags, calories, and option groups.
   */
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
