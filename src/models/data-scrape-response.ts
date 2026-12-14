import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionsSchema, type Actions } from "./actions.js";
import { brandingDataSchema, type BrandingData } from "./branding-data.js";
import { changeTrackingDataSchema, type ChangeTrackingData } from "./change-tracking-data.js";
import { menuDataSchema, type MenuData } from "./menu-data.js";
import { metadataInternalSchema, metadataSchema, type Metadata } from "./metadata.js";
import { productDataSchema, type ProductData } from "./product-data.js";

export type DataScrapeResponse = {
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
  changeTracking?: ChangeTrackingData | null;
  /**
   * Branding information extracted from the page if `branding` is in `formats`. Includes colors,
   * fonts, typography, spacing, components, and more.
   */
  branding?: BrandingData | null;
  /**
   * Product information extracted from the page if `product` is in `formats`. Includes title,
   * brand, category, description, and variants. Pricing, availability, and images live on each
   * variant.
   */
  product?: ProductData | null;
  /**
   * Menu information extracted from the page if `menu` is in `formats`. Includes the merchant,
   * currency, and a list of sections, where each section carries items with description, images,
   * price, availability, dietary tags, calories, and option groups.
   */
  menu?: MenuData | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataScrapeResponseProperties: s.Shape<DataScrapeResponse> = {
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
  metadata: s.optional(s.lazy(() => metadataInternalSchema)),
  warning: s.optionalNullable(s.string()),
  changeTracking: s.optionalNullable(s.lazy(() => changeTrackingDataSchema)),
  branding: s.optionalNullable(s.lazy(() => brandingDataSchema)),
  product: s.optionalNullable(s.lazy(() => productDataSchema)),
  menu: s.optionalNullable(s.lazy(() => menuDataSchema)),
};

export const dataScrapeResponseInternalSchema: Schema<DataScrapeResponse> = s.object<DataScrapeResponse>(
  dataScrapeResponseProperties,
  { additionalProperties: s.json() },
);

export const dataScrapeResponseSchema: Schema<DataScrapeResponse> = s.lazySchema(() =>
  s.object<DataScrapeResponse>(
    {
      ...dataScrapeResponseProperties,
      metadata: s.optional(s.lazy(() => metadataSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
