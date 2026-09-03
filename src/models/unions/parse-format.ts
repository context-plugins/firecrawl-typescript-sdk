import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { htmlSchema, type Html } from "../html.js";
import { imagesSchema, type Images } from "../images.js";
import { jsonSchema, type Json } from "../json.js";
import { linksSchema, type Links } from "../links.js";
import { markdownSchema, type Markdown } from "../markdown.js";
import { rawHtmlSchema, type RawHtml } from "../raw-html.js";
import { summarySchema, type Summary } from "../summary.js";

export type ParseFormat = Markdown | Summary | Html | RawHtml | Links | Images | Json;

export const parseFormatSchema: Schema<ParseFormat> = s.of<ParseFormat>(
  s.union([
    s.lazy(() => markdownSchema),
    s.lazy(() => summarySchema),
    s.lazy(() => htmlSchema),
    s.lazy(() => rawHtmlSchema),
    s.lazy(() => linksSchema),
    s.lazy(() => imagesSchema),
    s.lazy(() => jsonSchema),
  ]),
);
