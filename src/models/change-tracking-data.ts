import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeStatusSchema, type ChangeStatus } from "./change-status.js";
import { visibilitySchema, type Visibility } from "./visibility.js";

/**
 * Change tracking information if `changeTracking` is in `formats`. Only present when the
 * `changeTracking` format is requested.
 */
export type ChangeTrackingData = {
  /**
   * The timestamp of the previous scrape that the current page is being compared against. Null if
   * no previous scrape exists.
   */
  previousScrapeAt?: Date | null;
  /**
   * The result of the comparison between the two page versions. 'new' means this page did not exist
   * before, 'same' means content has not changed, 'changed' means content has changed, 'removed'
   * means the page was removed.
   */
  changeStatus?: ChangeStatus;
  /**
   * The visibility of the current page/URL. 'visible' means the URL was discovered through an
   * organic route (links or sitemap), 'hidden' means the URL was discovered through memory from
   * previous crawls.
   */
  visibility?: Visibility;
  /**
   * Git-style diff of changes when using 'git-diff' mode. Only present when the mode is set to
   * 'git-diff'.
   */
  diff?: string | null;
  /**
   * JSON comparison results when using 'json' mode. Only present when the mode is set to 'json'.
   * This will emit a list of all the keys and their values from the `previous` and `current`
   * scrapes based on the type defined in the `schema`. Example [here](/features/change-tracking)
   */
  json?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeTrackingDataSchema: Schema<ChangeTrackingData> = s.object<ChangeTrackingData>(
  {
    previousScrapeAt: s.optionalNullable(s.dateTime()),
    changeStatus: s.optional(s.lazy(() => changeStatusSchema)),
    visibility: s.optional(s.lazy(() => visibilitySchema)),
    diff: s.optionalNullable(s.string()),
    json: s.optionalNullable(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
