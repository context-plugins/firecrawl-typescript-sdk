import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { mode2Schema, type Mode2 } from "./mode2.js";
import { redactPiiEntitySchema, type RedactPiiEntity } from "./redact-pii-entity.js";
import { replaceStyleSchema, type ReplaceStyle } from "./replace-style.js";

export type RedactPiiOptions = {
  mode?: Mode2;
  entities?: RedactPiiEntity[];
  replaceStyle?: ReplaceStyle;
};

export const redactPiiOptionsSchema: Schema<RedactPiiOptions> = s.object<RedactPiiOptions>({
  mode: s.optional(s.lazy(() => mode2Schema)),
  entities: s.optional(s.array(s.lazy(() => redactPiiEntitySchema))),
  replaceStyle: s.optional(s.lazy(() => replaceStyleSchema)),
});
