import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { Mode2, mode2Schema } from "./mode2.js";
import { redactPiiEntitySchema, type RedactPiiEntity } from "./redact-pii-entity.js";
import { ReplaceStyle, replaceStyleSchema } from "./replace-style.js";

/** Tuning options for PII redaction. */
export type RedactPiiOptions = {
  /**
   * Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive`
   * increases recall with additional heuristics, and `fast` uses heuristics without the model call.
   *
   * @default Mode2.Accurate
   */
  mode?: Mode2;
  /**
   * Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.
   */
  entities?: RedactPiiEntity[];
  /**
   * `tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and
   * `remove` deletes the span text.
   *
   * @default ReplaceStyle.Tag
   */
  replaceStyle?: ReplaceStyle;
};

export const redactPiiOptionsSchema: Schema<RedactPiiOptions> = s.object<RedactPiiOptions>({
  mode: s.defaulted(mode2Schema, Mode2.Accurate),
  entities: s.optional(s.array(s.lazy(() => redactPiiEntitySchema))),
  replaceStyle: s.defaulted(replaceStyleSchema, ReplaceStyle.Tag),
});
