import { s, type Schema } from "../core/index.js";
import { emailSchema, type Email } from "./email.js";

export type MonitorNotification = {
  email?: Email;
};

export const monitorNotificationSchema: Schema<MonitorNotification> = s.object<MonitorNotification>({
  email: s.optional(s.lazy(() => emailSchema)),
});
