import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValuableSource = {
  url: string;
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const valuableSourceProperties: s.Shape<ValuableSource> = {
  url: s.string(),
  reason: s.optional(s.string()),
};

export const valuableSourceInternalSchema: Schema<ValuableSource> = s.object<ValuableSource>(
  valuableSourceProperties,
  { additionalProperties: s.json() },
);

export const valuableSourceSchema: Schema<ValuableSource> = s.lazySchema(() =>
  s.object<ValuableSource>(
    {
      ...valuableSourceProperties,
      url: s.string().check(s.url()),
      reason: s.optional(s.string().check(s.maxLength(1000))),
    },
    { additionalProperties: s.json() },
  ),
);
