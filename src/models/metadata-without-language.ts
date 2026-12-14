import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetadataWithoutLanguage = {
  title?: string;
  description?: string;
  /**
   * The original URL that was requested. May differ from the page's final URL if redirects
   * occurred.
   */
  sourceUrl?: string;
  /** The final URL of the page after all redirects have been followed. */
  url?: string;
  statusCode?: number;
  /** For PDF inputs, the number of pages parsed (capped by the parsers maxPages option). */
  numPages?: number;
  /**
   * For PDF inputs, the document's true page count before any maxPages capping. Omitted when it
   * cannot be determined; a totalPages greater than numPages indicates the result was truncated.
   */
  totalPages?: number;
  error?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataWithoutLanguageSchema: Schema<MetadataWithoutLanguage> =
  s.object<MetadataWithoutLanguage>(
    {
      title: s.optional(s.string()),
      description: s.optional(s.string()),
      sourceUrl: s.optional(s.string()),
      url: s.optional(s.string()),
      statusCode: s.optional(s.int()),
      numPages: s.optional(s.int()),
      totalPages: s.optional(s.int()),
      error: s.optionalNullable(s.string()),
      _keysMap: {
        sourceUrl: "sourceURL",
      },
    },
    { additionalProperties: s.json() },
  );
