import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const locationProperties: s.Shape<Location> = {
  country: s.defaulted(s.string(), "US"),
  languages: s.optional(s.array(s.string())),
};

export const locationInternalSchema: Schema<Location> = s.object<Location>(locationProperties, {
  additionalProperties: s.json(),
});

export const locationSchema: Schema<Location> = s.lazySchema(() =>
  s.object<Location>(
    {
      ...locationProperties,
      country: s.defaulted(s.string().check(s.pattern("^[A-Z]{2}$")), "US"),
    },
    { additionalProperties: s.json() },
  ),
);
