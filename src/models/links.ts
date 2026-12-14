import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeLinksSchema, type TypeLinks } from "./type-links.js";

export type Links = {
  type: TypeLinks;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksSchema: Schema<Links> = s.object<Links>(
  {
    type: typeLinksSchema,
  },
  { additionalProperties: s.json() },
);
