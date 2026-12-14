import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EventWebhook = {
  Completed: "completed",
  Page: "page",
  Failed: "failed",
  Started: "started",
} as const;
export type EventWebhook = (typeof EventWebhook)[keyof typeof EventWebhook] | (string & {});

export const eventWebhookSchema: EnumSchema<EventWebhook> = s.enumOf<EventWebhook>(EventWebhook);
