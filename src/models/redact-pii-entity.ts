import { s, type EnumSchema } from "../core/index.js";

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
