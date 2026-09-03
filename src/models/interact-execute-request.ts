import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { languageSchema, type Language } from "./language.js";

export type InteractExecuteRequest = {
  code: string;
  language?: Language;
  timeout?: number;
};

export const interactExecuteRequestSchema: Schema<InteractExecuteRequest> = s.object<InteractExecuteRequest>({
  code: s.string(),
  language: s.optional(s.lazy(() => languageSchema)),
  timeout: s.optional(s.number()),
});
