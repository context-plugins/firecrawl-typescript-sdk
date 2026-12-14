import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Email = {
  /** @default false */
  enabled?: boolean;
  recipients?: string[];
  /** Include changed page details in email summaries. @default false */
  includeDiffs?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const emailProperties: s.Shape<Email> = {
  enabled: s.defaulted(s.boolean(), false),
  recipients: s.optional(s.array(s.string())),
  includeDiffs: s.defaulted(s.boolean(), false),
};

export const emailInternalSchema: Schema<Email> = s.object<Email>(emailProperties, {
  additionalProperties: s.json(),
});

export const emailSchema: Schema<Email> = s.lazySchema(() =>
  s.object<Email>(
    {
      ...emailProperties,
      recipients: s.optional(s.array(s.string().check(s.email())).check(s.maxLength(25))),
    },
    { additionalProperties: s.json() },
  ),
);
