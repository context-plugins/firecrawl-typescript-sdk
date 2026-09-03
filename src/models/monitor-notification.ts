import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { emailSchema, type Email } from "./email.js";

export type MonitorNotification = {
  email?: Email;
};

export const monitorNotificationSchema: Schema<MonitorNotification> = s.object<MonitorNotification>({
  email: s.optional(s.lazy(() => emailSchema)),
});
