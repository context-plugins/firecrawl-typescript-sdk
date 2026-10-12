import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/**
 * Location settings for the request. When specified, this will use an appropriate proxy if
 * available and emulate the corresponding language and timezone settings. Defaults to 'US' if not
 * specified.
 */
export type Location = {
  /** ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP') @default "US" */
  country?: string;
  /**
   * Preferred languages and locales for the request in order of priority. Defaults to the language
   * of the specified location. See
   * https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language
   */
  languages?: string[];
};

export const locationSchema: Schema<Location> = s.object<Location>({
  country: s.defaulted(s.string(), "US"),
  languages: s.optional(s.array(s.string())),
});
