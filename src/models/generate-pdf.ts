import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";
import { type27Schema, type Type27 } from "./type27.js";

export type GeneratePdf = {
  type: Type27;
  format?: Format;
  landscape?: boolean;
  scale?: number;
};

export const generatePdfSchema: Schema<GeneratePdf> = s.object<GeneratePdf>({
  type: type27Schema,
  format: s.optional(s.lazy(() => formatSchema)),
  landscape: s.optional(s.boolean()),
  scale: s.optional(s.number()),
});
