import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Web = {
  type: "web";
  tbs?: string;
  location?: string;
};

export const webSchema: Schema<Web> = s.object<Web>({
  type: s.literal("web"),
  tbs: s.optional(s.string()),
  location: s.optional(s.string()),
});
