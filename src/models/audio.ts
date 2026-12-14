import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeAudioSchema, type TypeAudio } from "./type-audio.js";

/** Extract audio (MP3) from supported video URLs, e.g. YouTube. Returns a signed GCS URL. */
export type Audio = {
  type: TypeAudio;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioSchema: Schema<Audio> = s.object<Audio>(
  {
    type: typeAudioSchema,
  },
  { additionalProperties: s.json() },
);
