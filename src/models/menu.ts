import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeMenuSchema, type TypeMenu } from "./type-menu.js";

export type Menu = {
  type: TypeMenu;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const menuSchema: Schema<Menu> = s.object<Menu>(
  {
    type: typeMenuSchema,
  },
  { additionalProperties: s.json() },
);
