import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MissingContent = {
  topic: string;
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const missingContentProperties: s.Shape<MissingContent> = {
  topic: s.string(),
  description: s.optional(s.string()),
};

export const missingContentInternalSchema: Schema<MissingContent> = s.object<MissingContent>(
  missingContentProperties,
  { additionalProperties: s.json() },
);

export const missingContentSchema: Schema<MissingContent> = s.lazySchema(() =>
  s.object<MissingContent>(
    {
      ...missingContentProperties,
      topic: s.string().check(s.minLength(1), s.maxLength(200)),
      description: s.optional(s.string().check(s.maxLength(2000))),
    },
    { additionalProperties: s.json() },
  ),
);
