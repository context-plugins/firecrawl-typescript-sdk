import { s, type Schema } from "../../core/index.js";
import { waitByDurationSchema, type WaitByDuration } from "../wait-by-duration.js";
import { waitForElementSchema, type WaitForElement } from "../wait-for-element.js";

export type Wait = WaitByDuration | WaitForElement;

export const waitSchema: Schema<Wait> = s.of<Wait>(
  s.union([s.lazy(() => waitByDurationSchema), s.lazy(() => waitForElementSchema)]),
);
