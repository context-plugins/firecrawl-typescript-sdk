import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Metadata3 = {
  title?: string;
  description?: string;
  sourceUrl?: string;
  url?: string;
  statusCode?: number;
  numPages?: number;
  totalPages?: number;
  error?: string | null;
};

export const metadata3Schema: Schema<Metadata3> = s.object<Metadata3>({
  title: s.optional(s.string()),
  description: s.optional(s.string()),
  sourceUrl: s.optional(s.string()),
  url: s.optional(s.string()),
  statusCode: s.optional(s.number()),
  numPages: s.optional(s.number()),
  totalPages: s.optional(s.number()),
  error: s.optionalNullable(s.string()),
  _keysMap: {
    sourceUrl: "sourceURL",
  },
});
