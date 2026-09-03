import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { audioSchema, type Audio } from "../audio.js";
import { brandingSchema, type Branding } from "../branding.js";
import { changeTrackingSchema, type ChangeTracking } from "../change-tracking.js";
import { highlightsSchema, type Highlights } from "../highlights.js";
import { htmlSchema, type Html } from "../html.js";
import { imagesSchema, type Images } from "../images.js";
import { jsonSchema, type Json } from "../json.js";
import { linksSchema, type Links } from "../links.js";
import { markdownSchema, type Markdown } from "../markdown.js";
import { menuSchema, type Menu } from "../menu.js";
import { productSchema, type Product } from "../product.js";
import { questionSchema, type Question } from "../question.js";
import { rawHtmlSchema, type RawHtml } from "../raw-html.js";
import { screenshotSchema, type Screenshot } from "../screenshot.js";
import { summarySchema, type Summary } from "../summary.js";
import { videoSchema, type Video } from "../video.js";

export type Format1 =
  | Markdown
  | Summary
  | Html
  | RawHtml
  | Links
  | Images
  | Screenshot
  | Json
  | ChangeTracking
  | Branding
  | Product
  | Menu
  | Audio
  | Video
  | Question
  | Highlights;

export const format1Schema: Schema<Format1> = s.of<Format1>(
  s.union([
    s.lazy(() => markdownSchema),
    s.lazy(() => summarySchema),
    s.lazy(() => htmlSchema),
    s.lazy(() => rawHtmlSchema),
    s.lazy(() => linksSchema),
    s.lazy(() => imagesSchema),
    s.lazy(() => screenshotSchema),
    s.lazy(() => jsonSchema),
    s.lazy(() => changeTrackingSchema),
    s.lazy(() => brandingSchema),
    s.lazy(() => productSchema),
    s.lazy(() => menuSchema),
    s.lazy(() => audioSchema),
    s.lazy(() => videoSchema),
    s.lazy(() => questionSchema),
    s.lazy(() => highlightsSchema),
  ]),
);
