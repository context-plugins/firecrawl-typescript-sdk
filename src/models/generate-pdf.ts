import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";

export type GeneratePdf = {
  type: "pdf";
  format?: Format;
  landscape?: boolean;
  scale?: number;
};

export const generatePdfSchema: Schema<GeneratePdf> = s.object<GeneratePdf>({
  type: s.literal("pdf"),
  format: s.optional(s.lazy(() => formatSchema)),
  landscape: s.optional(s.boolean()),
  scale: s.optional(s.number()),
});
