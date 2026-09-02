import { s, type Schema } from "../core/index.js";

export type Profile1 = {
  name: string;
  saveChanges?: boolean;
};

export const profile1Schema: Schema<Profile1> = s.object<Profile1>({
  name: s.string(),
  saveChanges: s.optional(s.boolean()),
});
