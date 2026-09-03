import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Identifiers = {
  merchantItemId?: string;
};

export const identifiersSchema: Schema<Identifiers> = s.object<Identifiers>({
  merchantItemId: s.optional(s.string()),
});
