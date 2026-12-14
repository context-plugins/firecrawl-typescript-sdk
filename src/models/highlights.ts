import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeHighlightsSchema, type TypeHighlights } from "./type-highlights.js";

/**
 * Find relevant source text from the page. Returns the selected text in the response `highlights`
 * field.
 */
export type Highlights = {
  type: TypeHighlights;
  /** The text-selection query to run against the page. Maximum 10,000 characters. */
  query: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const highlightsProperties: s.Shape<Highlights> = {
  type: typeHighlightsSchema,
  query: s.string(),
};

export const highlightsInternalSchema: Schema<Highlights> = s.object<Highlights>(highlightsProperties, {
  additionalProperties: s.json(),
});

export const highlightsSchema: Schema<Highlights> = s.lazySchema(() =>
  s.object<Highlights>(
    {
      ...highlightsProperties,
      query: s.string().check(s.maxLength(10000)),
    },
    { additionalProperties: s.json() },
  ),
);
