import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/**
 * User attribution included with SIEM logging events when SIEM Logging is enabled for the
 * organization.
 */
export type AuditMetadata = {
  /** The username associated with the request. */
  username: string;
};

const auditMetadataProperties: s.Shape<AuditMetadata> = {
  username: s.string(),
};

export const auditMetadataInternalSchema: Schema<AuditMetadata> =
  s.object<AuditMetadata>(auditMetadataProperties);

export const auditMetadataSchema: Schema<AuditMetadata> = s.lazySchema(() =>
  s.object<AuditMetadata>({
    ...auditMetadataProperties,
    username: s.string().check(s.maxLength(1024)),
  }),
);
