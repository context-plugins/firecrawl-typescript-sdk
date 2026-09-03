import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Pdf = {
  type: "pdf";
};

export const pdfSchema: Schema<Pdf> = s.object<Pdf>({
  type: s.literal("pdf"),
});
