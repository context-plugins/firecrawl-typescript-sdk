import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Enable persistent storage across interact sessions. Data saved in one session can be loaded in a
 * later session using the same name.
 */
export type ProfileInteractRequest = {
  /** A name for the profile. Sessions with the same name share storage. */
  name: string;
  /**
   * When true, browser state is saved back to the profile on close. Set to false to load existing
   * data without writing. Multiple non-saving sessions are allowed but only one saving session at a
   * time.
   *
   * @default true
   */
  saveChanges?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const profileInteractRequestProperties: s.Shape<ProfileInteractRequest> = {
  name: s.string(),
  saveChanges: s.defaulted(s.boolean(), true),
};

export const profileInteractRequestInternalSchema: Schema<ProfileInteractRequest> =
  s.object<ProfileInteractRequest>(profileInteractRequestProperties, { additionalProperties: s.json() });

export const profileInteractRequestSchema: Schema<ProfileInteractRequest> = s.lazySchema(() =>
  s.object<ProfileInteractRequest>(
    {
      ...profileInteractRequestProperties,
      name: s.string().check(s.minLength(1), s.maxLength(128)),
    },
    { additionalProperties: s.json() },
  ),
);
