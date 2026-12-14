import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataWithoutLanguageSchema, type MetadataWithoutLanguage } from "./metadata-without-language.js";

export type NewsData = {
  /** Title of the article */
  title?: string;
  /** Snippet from the article */
  snippet?: string;
  /** URL of the article */
  url?: string;
  /** Date of the article */
  date?: string;
  /** Image URL of the article */
  imageUrl?: string;
  /** Position of the article */
  position?: number;
  /** Markdown content if scraping was requested */
  markdown?: string | null;
  /** HTML content if requested in formats */
  html?: string | null;
  /** Raw HTML content if requested in formats */
  rawHtml?: string | null;
  /** Links found if requested in formats */
  links?: string[];
  /**
   * Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be
   * downloaded.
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
  metadata?: MetadataWithoutLanguage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const newsDataSchema: Schema<NewsData> = s.object<NewsData>(
  {
    title: s.optional(s.string()),
    snippet: s.optional(s.string()),
    url: s.optional(s.string()),
    date: s.optional(s.string()),
    imageUrl: s.optional(s.string()),
    position: s.optional(s.int()),
    markdown: s.optionalNullable(s.string()),
    html: s.optionalNullable(s.string()),
    rawHtml: s.optionalNullable(s.string()),
    links: s.optional(s.array(s.string())),
    screenshot: s.optionalNullable(s.string()),
    audio: s.optionalNullable(s.string()),
    video: s.optionalNullable(s.string()),
    metadata: s.optional(s.lazy(() => metadataWithoutLanguageSchema)),
  },
  { additionalProperties: s.json() },
);
