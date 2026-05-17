export type DurationOption = 5 | 8 | 10 | 12;
export type AspectRatio = "16:9" | "9:16" | "1:1";

export type ModelDef = {
  id: string;
  /** small badge label shown on top-left of the card */
  badge: string;
  /** badge color tone */
  badgeTone: "amber" | "indigo" | "emerald" | "rose";
  title: string;
  /** subtitle below the title */
  subtitle: string;
  /** the freepik endpoint slug, e.g. "kling-v2-6-pro" -> POST /v1/ai/image-to-video/kling-v2-6-pro */
  endpoint: string;
  /** kind of generation tab this model belongs to */
  tab: "video-gen" | "motion-control" | "music-gen";
  /** required reference image */
  requiresImage: boolean;
  /** allowed durations, undefined = no duration field */
  durations?: DurationOption[];
  /** allowed aspect ratios, undefined = no AR field */
  aspectRatios?: AspectRatio[];
};

export const VIDEO_MODELS: ModelDef[] = [
  {
    id: "kling-2-6-std",
    badge: "2.6 STD",
    badgeTone: "amber",
    title: "Kling 2.6 Standard",
    subtitle: "Image-to-video · i2v",
    endpoint: "kling-v2-6",
    tab: "video-gen",
    requiresImage: true,
    durations: [5, 10],
    aspectRatios: ["16:9", "9:16", "1:1"]
  },
  {
    id: "kling-2-6-pro",
    badge: "2.6 PRO",
    badgeTone: "amber",
    title: "Kling 2.6 Pro",
    subtitle: "Image-to-video · i2v",
    endpoint: "kling-v2-6-pro",
    tab: "video-gen",
    requiresImage: true,
    durations: [5, 10],
    aspectRatios: ["16:9", "9:16", "1:1"]
  },
  {
    id: "kling-3-std",
    badge: "3 STD",
    badgeTone: "amber",
    title: "Kling 3 Standard",
    subtitle: "Image-to-video · i2v",
    endpoint: "kling-v3",
    tab: "video-gen",
    requiresImage: true,
    durations: [5, 10],
    aspectRatios: ["16:9", "9:16", "1:1"]
  },
  {
    id: "kling-3-pro",
    badge: "3 PRO",
    badgeTone: "amber",
    title: "Kling 3 Pro",
    subtitle: "Image-to-video · i2v",
    endpoint: "kling-v3-pro",
    tab: "video-gen",
    requiresImage: true,
    durations: [5, 10],
    aspectRatios: ["16:9", "9:16", "1:1"]
  },
  {
    id: "kling-4k",
    badge: "4K",
    badgeTone: "amber",
    title: "Kling 4K",
    subtitle: "Ultra high resolution · i2v",
    endpoint: "kling-4k",
    tab: "video-gen",
    requiresImage: true,
    durations: [5, 10],
    aspectRatios: ["16:9", "9:16", "1:1"]
  },
  {
    id: "seedance-1-5-pro",
    badge: "1.5 PRO",
    badgeTone: "indigo",
    title: "Seedance 1.5 Pro",
    subtitle: "Image-to-video · 480p",
    endpoint: "seedance-1-5-pro-480p",
    tab: "video-gen",
    requiresImage: true,
    durations: [5, 8, 10, 12],
    aspectRatios: ["16:9", "9:16", "1:1"]
  }
];

export const MOTION_MODELS: ModelDef[] = [
  {
    id: "kling-2-6-motion-pro",
    badge: "2.6 PRO",
    badgeTone: "emerald",
    title: "Kling 2.6 Motion Control Pro",
    subtitle: "Motion control · video",
    endpoint: "kling-v2-6-motion-control-pro",
    tab: "motion-control",
    requiresImage: true,
    durations: [5, 10],
    aspectRatios: ["16:9", "9:16", "1:1"]
  }
];

export const MUSIC_MODELS: ModelDef[] = [
  {
    id: "magnific-music",
    badge: "MUSIC",
    badgeTone: "rose",
    title: "Magnific Music",
    subtitle: "Text-to-music · stereo",
    endpoint: "magnific-music",
    tab: "music-gen",
    requiresImage: false,
    durations: [5, 8, 10, 12]
  }
];

export const ALL_MODELS = [...VIDEO_MODELS, ...MOTION_MODELS, ...MUSIC_MODELS];

export function findModel(id: string): ModelDef | undefined {
  return ALL_MODELS.find((m) => m.id === id);
}
