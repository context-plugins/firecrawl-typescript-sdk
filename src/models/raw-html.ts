import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeRawHtmlSchema, type TypeRawHtml } from "./type-raw-html.js";

export type RawHtml = {
  type: TypeRawHtml;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rawHtmlSchema: Schema<RawHtml> = s.object<RawHtml>(
  {
    type: typeRawHtmlSchema,
  },
  { additionalProperties: s.json() },
);
