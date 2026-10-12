import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ResearchPaperMetadata = {
  /** Canonical paper id. */
  paperId: string;
  /** Source identifiers grouped by namespace. */
  ids?: Record<string, Record<string, unknown>>;
  title: string;
  abstract: string;
  /** Comma-joined author names. */
  authors?: string;
  /** Paper categories. */
  categories?: string[];
  /** Original creation date string. */
  createdDate?: string;
  /** Last-updated date string. */
  updateDate?: string;
};

export const researchPaperMetadataSchema: Schema<ResearchPaperMetadata> = s.object<ResearchPaperMetadata>({
  paperId: s.string(),
  ids: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
  title: s.string(),
  abstract: s.string(),
  authors: s.optional(s.string()),
  categories: s.optional(s.array(s.string())),
  createdDate: s.optional(s.string()),
  updateDate: s.optional(s.string()),
});
