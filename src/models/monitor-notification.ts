import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailInternalSchema, emailSchema, type Email } from "./email.js";

export type MonitorNotification = {
  email?: Email;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const monitorNotificationProperties: s.Shape<MonitorNotification> = {
  email: s.optional(s.lazy(() => emailInternalSchema)),
};

export const monitorNotificationInternalSchema: Schema<MonitorNotification> = s.object<MonitorNotification>(
  monitorNotificationProperties,
  { additionalProperties: s.json() },
);

export const monitorNotificationSchema: Schema<MonitorNotification> = s.lazySchema(() =>
  s.object<MonitorNotification>(
    {
      ...monitorNotificationProperties,
      email: s.optional(s.lazy(() => emailSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
