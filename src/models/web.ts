import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeWebSchema, type TypeWeb } from "./type-web.js";

export type Web = {
  type: TypeWeb;
  /**
   * Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`,
   * `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort
   * by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.
   */
  tbs?: string;
  /** Location parameter for search results */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webSchema: Schema<Web> = s.object<Web>(
  {
    type: typeWebSchema,
    tbs: s.optional(s.string()),
    location: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
