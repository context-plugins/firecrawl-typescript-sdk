import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { merchantSchema, type Merchant } from "./merchant.js";
import { sectionSchema, type Section } from "./section.js";

/**
 * Menu information extracted from the page if `menu` is in `formats`. Includes the merchant,
 * currency, and a list of sections, where each section carries items with description, images,
 * price, availability, dietary tags, calories, and option groups.
 */
export type MenuData = {
  /** Whether the page was identified as a menu. */
  isMenu: boolean;
  /** A confidence score between 0 and 1 for the menu extraction. */
  confidence?: number;
  /** The merchant the menu belongs to. */
  merchant?: Merchant;
  /**
   * The ISO 4217 currency code for the menu (e.g. 'USD'), reported only when the page sources it.
   */
  currency?: string;
  /** Menu sections (e.g. 'Appetizers', 'Entrees'). */
  sections: Section[];
  /** The URL the menu was extracted from. */
  sourceUrl?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const menuDataSchema: Schema<MenuData> = s.object<MenuData>(
  {
    isMenu: s.boolean(),
    confidence: s.optional(s.float64()),
    merchant: s.optional(s.lazy(() => merchantSchema)),
    currency: s.optional(s.string()),
    sections: s.array(s.lazy(() => sectionSchema)),
    sourceUrl: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);
