import { s, type Schema } from "../core/index.js";

export type AuditMetadata = {
  username: string;
};

export const auditMetadataSchema: Schema<AuditMetadata> = s.object<AuditMetadata>({
  username: s.string(),
});
