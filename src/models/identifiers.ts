import { s, type Schema } from "../core/index.js";

export type Identifiers = {
  merchantItemId?: string;
};

export const identifiersSchema: Schema<Identifiers> = s.object<Identifiers>({
  merchantItemId: s.optional(s.string()),
});
