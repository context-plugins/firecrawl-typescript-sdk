import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeWaitByDurationSchema, type TypeWaitByDuration } from "./type-wait-by-duration.js";

export type WaitByDuration = {
  /** Wait for a specified amount of milliseconds */
  type: TypeWaitByDuration;
  /** Number of milliseconds to wait */
  milliseconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const waitByDurationProperties: s.Shape<WaitByDuration> = {
  type: typeWaitByDurationSchema,
  milliseconds: s.int(),
};

export const waitByDurationInternalSchema: Schema<WaitByDuration> = s.object<WaitByDuration>(
  waitByDurationProperties,
  { additionalProperties: s.json() },
);

export const waitByDurationSchema: Schema<WaitByDuration> = s.lazySchema(() =>
  s.object<WaitByDuration>(
    {
      ...waitByDurationProperties,
      milliseconds: s.int().check(s.gte(1)),
    },
    { additionalProperties: s.json() },
  ),
);
