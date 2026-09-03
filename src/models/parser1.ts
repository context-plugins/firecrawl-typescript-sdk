import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { mode4Schema, type Mode4 } from "./mode4.js";

export type Parser1 = {
  type: "pdf";
  mode?: Mode4;
  maxPages?: number;
};

export const parser1Schema: Schema<Parser1> = s.object<Parser1>({
  type: s.literal("pdf"),
  mode: s.optional(s.lazy(() => mode4Schema)),
  maxPages: s.optional(s.number()),
});
