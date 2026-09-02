import { s, type Schema } from "../core/index.js";

export type Profile = {
  name: string;
  saveChanges?: boolean;
};

export const profileSchema: Schema<Profile> = s.object<Profile>({
  name: s.string(),
  saveChanges: s.optional(s.boolean()),
});
