import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusCancelled = {
  Cancelled: "cancelled",
} as const;
export type StatusCancelled = (typeof StatusCancelled)[keyof typeof StatusCancelled] | (string & {});

export const statusCancelledSchema: EnumSchema<StatusCancelled> = s.enumOf<StatusCancelled>(StatusCancelled);
