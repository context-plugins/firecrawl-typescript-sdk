import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Email = {
  /** @default false */
  enabled?: boolean;
  recipients?: string[];
  /** Include changed page details in email summaries. @default false */
  includeDiffs?: boolean;
};

export const emailSchema: Schema<Email> = s.object<Email>({
  enabled: s.defaulted(s.boolean(), false),
  recipients: s.optional(s.array(s.string())),
  includeDiffs: s.defaulted(s.boolean(), false),
});
