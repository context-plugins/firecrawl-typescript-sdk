import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { merchantSchema, type Merchant } from "./merchant.js";
import { sectionSchema, type Section } from "./section.js";

export type Menu1 = {
  isMenu: boolean;
  confidence?: number;
  merchant?: Merchant;
  currency?: string;
  sections: Section[];
  sourceUrl?: string | null;
};

export const menu1Schema: Schema<Menu1> = s.object<Menu1>({
  isMenu: s.boolean(),
  confidence: s.optional(s.number()),
  merchant: s.optional(s.lazy(() => merchantSchema)),
  currency: s.optional(s.string()),
  sections: s.array(s.lazy(() => sectionSchema)),
  sourceUrl: s.optionalNullable(s.string()),
});
