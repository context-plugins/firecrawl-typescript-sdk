import { s, type Schema } from "../core/index.js";

export type MissingContent = {
  topic: string;
  description?: string;
};

export const missingContentSchema: Schema<MissingContent> = s.object<MissingContent>({
  topic: s.string(),
  description: s.optional(s.string()),
});
