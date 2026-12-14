import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScrapeInteract429ErrorInteractWithScrapeBrowserSession = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scrapeInteract429ErrorInteractWithScrapeBrowserSessionSchema: Schema<ScrapeInteract429ErrorInteractWithScrapeBrowserSession> =
  s.object<ScrapeInteract429ErrorInteractWithScrapeBrowserSession>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
