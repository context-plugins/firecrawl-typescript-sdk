import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Email = {
  enabled?: boolean;
  recipients?: string[];
  includeDiffs?: boolean;
};

export const emailSchema: Schema<Email> = s.object<Email>({
  enabled: s.optional(s.boolean()),
  recipients: s.optional(s.array(s.string())),
  includeDiffs: s.optional(s.boolean()),
});
