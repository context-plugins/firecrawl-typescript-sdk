import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { gitHubSchema, type GitHub } from "../git-hub.js";
import { pdfSchema, type Pdf } from "../pdf.js";
import { researchSchema, type Research } from "../research.js";

export type Category = GitHub | Research | Pdf;

export const categorySchema: Schema<Category> = s.of<Category>(
  s.union([s.lazy(() => gitHubSchema), s.lazy(() => researchSchema), s.lazy(() => pdfSchema)]),
);
