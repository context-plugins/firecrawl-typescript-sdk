import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Public PII entity buckets supported by Firecrawl redaction. */
export const RedactPiiEntity = {
  Person: "PERSON",
  Email: "EMAIL",
  Phone: "PHONE",
  Location: "LOCATION",
  Financial: "FINANCIAL",
  Secret: "SECRET",
} as const;
export type RedactPiiEntity = (typeof RedactPiiEntity)[keyof typeof RedactPiiEntity] | (string & {});

export const redactPiiEntitySchema: EnumSchema<RedactPiiEntity> = s.enumOf<RedactPiiEntity>(RedactPiiEntity);
