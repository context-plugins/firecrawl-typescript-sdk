import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/**
 * Enable persistent storage across interact sessions. Data saved in one session can be loaded in a
 * later session using the same name.
 */
export type Profile1 = {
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
};

export const profile1Schema: Schema<Profile1> = s.object<Profile1>({
  name: s.string(),
  saveChanges: s.defaulted(s.boolean(), true),
});
