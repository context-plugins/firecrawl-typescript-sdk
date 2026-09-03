import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type MissingContent = {
  topic: string;
  description?: string;
};

export const missingContentSchema: Schema<MissingContent> = s.object<MissingContent>({
  topic: s.string(),
  description: s.optional(s.string()),
});
