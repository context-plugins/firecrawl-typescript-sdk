import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";
import { typeChangeTrackingSchema, type TypeChangeTracking } from "./type-change-tracking.js";

export type ChangeTracking = {
  type: TypeChangeTracking;
  /**
   * The mode to use for change tracking. 'git-diff' provides a detailed diff, and 'json' compares
   * extracted JSON data.
   */
  modes?: Mode[];
  /**
   * Schema for JSON extraction when using 'json' mode. Defines the structure of data to extract and
   * compare. Must conform to [JSON Schema](https://json-schema.org/).
   */
  schema?: Record<string, unknown>;
  /**
   * Prompt to use for change tracking when using 'json' mode. If not provided, the default prompt
   * will be used.
   */
  prompt?: string;
  /**
   * Tag to use for change tracking. Tags can separate change tracking history into separate
   * "branches", where change tracking with a specific tagwill only compare to scrapes made in the
   * same tag. If not provided, the default tag (null) will be used.
   */
  tag?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeTrackingSchema: Schema<ChangeTracking> = s.object<ChangeTracking>(
  {
    type: typeChangeTrackingSchema,
    modes: s.optional(s.array(s.lazy(() => modeSchema))),
    schema: s.optional(s.record(s.string(), s.unknown())),
    prompt: s.optional(s.string()),
    tag: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);
