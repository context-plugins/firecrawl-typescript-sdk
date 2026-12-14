import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Enable persistent browser storage across scrape and interact sessions. Pass a profile when
 * scraping to preserve cookies, localStorage, and session data. Sessions with the same profile name
 * share browser state.
 */
export type Profile = {
  /**
   * A name for the profile. Scrapes with the same name share browser state (cookies, localStorage,
   * sessions).
   */
  name: string;
  /**
   * When true, browser state is saved back to the profile when the interact session stops. Set to
   * false to load existing data without writing. Only one saving session is allowed at a time.
   *
   * @default true
   */
  saveChanges?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const profileProperties: s.Shape<Profile> = {
  name: s.string(),
  saveChanges: s.defaulted(s.boolean(), true),
};

export const profileInternalSchema: Schema<Profile> = s.object<Profile>(profileProperties, {
  additionalProperties: s.json(),
});

export const profileSchema: Schema<Profile> = s.lazySchema(() =>
  s.object<Profile>(
    {
      ...profileProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
    },
    { additionalProperties: s.json() },
  ),
);
