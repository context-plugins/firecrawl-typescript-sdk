import { s, type Schema } from "../../core/index.js";

export type AnyOtherMetadata = string | string[];

export const anyOtherMetadataSchema: Schema<AnyOtherMetadata> = s.of<AnyOtherMetadata>(
  s.union([s.string(), s.array(s.string())]),
);
