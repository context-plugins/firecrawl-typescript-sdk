import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { metadata3Schema, type Metadata3 } from "./metadata3.js";

export type Web1 = {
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
  metadata?: Metadata3;
};

export const web1Schema: Schema<Web1> = s.object<Web1>({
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
  metadata: s.optional(s.lazy(() => metadata3Schema)),
});
