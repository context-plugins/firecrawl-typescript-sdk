import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { mode1Schema, type Mode1 } from "./mode1.js";

export type Parser = {
  type: "pdf";
  mode?: Mode1;
  maxPages?: number;
};

export const parserSchema: Schema<Parser> = s.object<Parser>({
  type: s.literal("pdf"),
  mode: s.optional(s.lazy(() => mode1Schema)),
  maxPages: s.optional(s.number()),
});
