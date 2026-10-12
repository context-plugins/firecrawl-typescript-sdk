import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Other metadata extracted from HTML, can be a string or array of strings */
export type AnyOtherMetadata = string | string[];

export const anyOtherMetadataSchema: Schema<AnyOtherMetadata> = s.of<AnyOtherMetadata>(
  s.union([s.string(), s.array(s.string())]),
);
