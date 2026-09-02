import { s, type Schema } from "../core/index.js";

export type Location = {
  country?: string;
  languages?: string[];
};

export const locationSchema: Schema<Location> = s.object<Location>({
  country: s.optional(s.string()),
  languages: s.optional(s.array(s.string())),
});
