import { s, type EnumSchema } from "../core/index.js";

export const Event = {
  MonitorPage: "monitor.page",
  MonitorCheckCompleted: "monitor.check.completed",
} as const;
export type Event = (typeof Event)[keyof typeof Event] | (string & {});

export const eventSchema: EnumSchema<Event> = s.enumOf<Event>(Event);
