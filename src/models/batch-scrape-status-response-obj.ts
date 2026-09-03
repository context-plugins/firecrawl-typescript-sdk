import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { data2Schema, type Data2 } from "./data2.js";

export type BatchScrapeStatusResponseObj = {
  status?: string;
  total?: number;
  completed?: number;
  creditsUsed?: number;
  expiresAt?: Date;
  createdAt?: Date;
  completedAt?: Date;
  duration?: number;
  next?: string | null;
  data?: Data2[];
};

export const batchScrapeStatusResponseObjSchema: Schema<BatchScrapeStatusResponseObj> =
  s.object<BatchScrapeStatusResponseObj>({
    status: s.optional(s.string()),
    total: s.optional(s.number()),
    completed: s.optional(s.number()),
    creditsUsed: s.optional(s.number()),
    expiresAt: s.optional(s.dateTime()),
    createdAt: s.optional(s.dateTime()),
    completedAt: s.optional(s.dateTime()),
    duration: s.optional(s.number()),
    next: s.optionalNullable(s.string()),
    data: s.optional(s.array(s.lazy(() => data2Schema))),
  });
