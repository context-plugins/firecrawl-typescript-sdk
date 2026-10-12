import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type40Schema, type Type40 } from "./type40.js";

export type Web = {
  type: Type40;
  /**
   * Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`,
   * `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort
   * by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.
   */
  tbs?: string;
  /** Location parameter for search results */
  location?: string;
};

export const webSchema: Schema<Web> = s.object<Web>({
  type: type40Schema,
  tbs: s.optional(s.string()),
  location: s.optional(s.string()),
});
