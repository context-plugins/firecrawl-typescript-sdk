import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { buttonPrimarySchema, type ButtonPrimary } from "./button-primary.js";
import { buttonSecondarySchema, type ButtonSecondary } from "./button-secondary.js";

/** UI component styles. */
export type Components = {
  /** Primary button styles. */
  buttonPrimary?: ButtonPrimary;
  /** Secondary button styles. */
  buttonSecondary?: ButtonSecondary;
  /** Input field styles. */
  input?: Record<string, unknown>;
};

export const componentsSchema: Schema<Components> = s.object<Components>({
  buttonPrimary: s.optional(s.lazy(() => buttonPrimarySchema)),
  buttonSecondary: s.optional(s.lazy(() => buttonSecondarySchema)),
  input: s.optional(s.record(s.string(), s.unknown())),
});
