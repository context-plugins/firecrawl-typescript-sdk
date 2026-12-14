import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataWithoutLanguageSchema, type MetadataWithoutLanguage } from "./metadata-without-language.js";

export type WebData = {
  /** Title from search result */
  title?: string;
  /** Description from search result */
  description?: string;
  /** URL of the search result */
  url?: string;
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

export const webDataSchema: Schema<WebData> = s.object<WebData>(
  {
    title: s.optional(s.string()),
    description: s.optional(s.string()),
    url: s.optional(s.string()),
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
