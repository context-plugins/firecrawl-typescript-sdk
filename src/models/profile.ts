import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Profile = {
  name: string;
  saveChanges?: boolean;
};

export const profileSchema: Schema<Profile> = s.object<Profile>({
  name: s.string(),
  saveChanges: s.optional(s.boolean()),
});
