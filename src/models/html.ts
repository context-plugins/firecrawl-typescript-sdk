import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeHtmlSchema, type TypeHtml } from "./type-html.js";

export type Html = {
  type: TypeHtml;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const htmlSchema: Schema<Html> = s.object<Html>(
  {
    type: typeHtmlSchema,
  },
  { additionalProperties: s.json() },
);
