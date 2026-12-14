import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anyOtherMetadataSchema, type AnyOtherMetadata } from "./unions/any-other-metadata.js";
import { descriptionSchema, type Description } from "./unions/description.js";
import { keywordsSchema, type Keywords } from "./unions/keywords.js";
import { languageMetadataSchema, type LanguageMetadata } from "./unions/language-metadata.js";
import { titleSchema, type Title } from "./unions/title.js";

export type Metadata = {
  /** Title extracted from the page, can be a string or array of strings */
  title?: Title;
  /** Description extracted from the page, can be a string or array of strings */
  description?: Description;
  /** Language extracted from the page, can be a string or array of strings */
  language?: LanguageMetadata | null;
  /**
   * The original URL that was requested. May differ from the page's final URL if redirects
   * occurred.
   */
  sourceUrl?: string;
  /** The final URL of the page after all redirects have been followed. */
  url?: string;
  /** Keywords extracted from the page, can be a string or array of strings */
  keywords?: Keywords;
  /** Alternative locales for the page */
  ogLocaleAlternate?: string[];
  /** Other metadata extracted from HTML, can be a string or array of strings */
  anyOtherMetadata?: AnyOtherMetadata;
  /** The status code of the page */
  statusCode?: number;
  /** For PDF inputs, the number of pages parsed (capped by the parsers maxPages option). */
  numPages?: number;
  /**
   * For PDF inputs, the document's true page count before any maxPages capping. Omitted when it
   * cannot be determined; a totalPages greater than numPages indicates the result was truncated.
   */
  totalPages?: number;
  /** The content type (MIME type) of the page, e.g. text/html, application/pdf */
  contentType?: string;
  /** The error message of the page */
  error?: string | null;
  /** Whether this scrape was throttled due to team concurrency limits */
  concurrencyLimited?: boolean;
  /**
   * Time in milliseconds the request waited in the concurrency queue. Only present when
   * concurrencyLimited is true.
   */
  concurrencyQueueDurationMs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const metadataProperties: s.Shape<Metadata> = {
  title: s.optional(s.lazy(() => titleSchema)),
  description: s.optional(s.lazy(() => descriptionSchema)),
  language: s.optionalNullable(s.lazy(() => languageMetadataSchema)),
  sourceUrl: s.optional(s.string()),
  url: s.optional(s.string()),
  keywords: s.optional(s.lazy(() => keywordsSchema)),
  ogLocaleAlternate: s.optional(s.array(s.string())),
  anyOtherMetadata: s.optional(s.lazy(() => anyOtherMetadataSchema)),
  statusCode: s.optional(s.int()),
  numPages: s.optional(s.int()),
  totalPages: s.optional(s.int()),
  contentType: s.optional(s.string()),
  error: s.optionalNullable(s.string()),
  concurrencyLimited: s.optional(s.boolean()),
  concurrencyQueueDurationMs: s.optional(s.float64()),
  _keysMap: {
    sourceUrl: "sourceURL",
    anyOtherMetadata: "<any other metadata>",
  },
};

export const metadataInternalSchema: Schema<Metadata> = s.object<Metadata>(metadataProperties, {
  additionalProperties: s.json(),
});

export const metadataSchema: Schema<Metadata> = s.lazySchema(() =>
  s.object<Metadata>(
    {
      ...metadataProperties,
      sourceUrl: s.optional(s.string().check(s.url())),
      url: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
