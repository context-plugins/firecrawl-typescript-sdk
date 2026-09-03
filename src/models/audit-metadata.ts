import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type AuditMetadata = {
  username: string;
};

export const auditMetadataSchema: Schema<AuditMetadata> = s.object<AuditMetadata>({
  username: s.string(),
});
