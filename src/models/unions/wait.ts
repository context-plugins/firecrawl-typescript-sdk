import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  waitByDurationInternalSchema,
  waitByDurationSchema,
  type WaitByDuration,
} from "../wait-by-duration.js";
import { waitForElementSchema, type WaitForElement } from "../wait-for-element.js";

export type Wait = WaitByDuration | WaitForElement;

export const waitInternalSchema: Schema<Wait> = s.of<Wait>(
  s.union([s.lazy(() => waitByDurationInternalSchema), s.lazy(() => waitForElementSchema)]),
);

export const waitSchema: Schema<Wait> = s.lazySchema(() =>
  s.of<Wait>(s.union([s.lazy(() => waitByDurationSchema), s.lazy(() => waitForElementSchema)])),
);
