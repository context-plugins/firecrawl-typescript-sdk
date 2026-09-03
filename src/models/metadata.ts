import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { anyOtherMetadataSchema, type AnyOtherMetadata } from "./unions/any-other-metadata.js";
import { descriptionSchema, type Description } from "./unions/description.js";
import { keywordsSchema, type Keywords } from "./unions/keywords.js";
import { language1Schema, type Language1 } from "./unions/language1.js";
import { titleSchema, type Title } from "./unions/title.js";

export type Metadata = {
  title?: Title;
  description?: Description;
  language?: Language1 | null;
  sourceUrl?: string;
  url?: string;
  keywords?: Keywords;
  ogLocaleAlternate?: string[];
  anyOtherMetadata?: AnyOtherMetadata;
  statusCode?: number;
  numPages?: number;
  totalPages?: number;
  contentType?: string;
  error?: string | null;
  concurrencyLimited?: boolean;
  concurrencyQueueDurationMs?: number;
};

export const metadataSchema: Schema<Metadata> = s.object<Metadata>({
  title: s.optional(s.lazy(() => titleSchema)),
  description: s.optional(s.lazy(() => descriptionSchema)),
  language: s.optionalNullable(s.lazy(() => language1Schema)),
  sourceUrl: s.optional(s.string()),
  url: s.optional(s.string()),
  keywords: s.optional(s.lazy(() => keywordsSchema)),
  ogLocaleAlternate: s.optional(s.array(s.string())),
  anyOtherMetadata: s.optional(s.lazy(() => anyOtherMetadataSchema)),
  statusCode: s.optional(s.number()),
  numPages: s.optional(s.number()),
  totalPages: s.optional(s.number()),
  contentType: s.optional(s.string()),
  error: s.optionalNullable(s.string()),
  concurrencyLimited: s.optional(s.boolean()),
  concurrencyQueueDurationMs: s.optional(s.number()),
  _keysMap: {
    sourceUrl: "sourceURL",
    anyOtherMetadata: "<any other metadata>",
  },
});
