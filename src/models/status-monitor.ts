import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusMonitor = {
  Active: "active",
  Paused: "paused",
  Deleted: "deleted",
} as const;
export type StatusMonitor = (typeof StatusMonitor)[keyof typeof StatusMonitor] | (string & {});

export const statusMonitorSchema: EnumSchema<StatusMonitor> = s.enumOf<StatusMonitor>(StatusMonitor);
