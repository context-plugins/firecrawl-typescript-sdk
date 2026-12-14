import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeAudio = {
  Audio: "audio",
} as const;
export type TypeAudio = (typeof TypeAudio)[keyof typeof TypeAudio] | (string & {});

export const typeAudioSchema: EnumSchema<TypeAudio> = s.enumOf<TypeAudio>(TypeAudio);
