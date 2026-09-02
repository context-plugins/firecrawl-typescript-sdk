import { s, type Schema } from "../../core/index.js";
import { redactPiiOptionsSchema, type RedactPiiOptions } from "../redact-pii-options.js";

export type RedactPii = boolean | RedactPiiOptions;

export const redactPiiSchema: Schema<RedactPii> = s.of<RedactPii>(
  s.union([s.boolean(), s.lazy(() => redactPiiOptionsSchema)]),
);
