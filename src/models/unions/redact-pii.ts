import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { redactPiiOptionsSchema, type RedactPiiOptions } from "../redact-pii-options.js";

export type RedactPii = boolean | RedactPiiOptions;

export const redactPiiSchema: Schema<RedactPii> = s.of<RedactPii>(
  s.union([s.boolean(), s.lazy(() => redactPiiOptionsSchema)]),
);
