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

export const auditMetadataSchema: Schema<AuditMetadata> = s.object<AuditMetadata>({
  username: s.string(),
});
