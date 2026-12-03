import type { Lang } from "./content";

/*
 * Ready-made videos (e.g. made in Google Flow), shown before the animated explainer.
 * Put the files in public/videos/ and list them here: topic id → language → file path.
 * Topics/languages not listed here simply show the animated video, as before.
 */
const VIDEOS: Record<string, Partial<Record<Lang, string>>> = {
  solar: { hi: "/videos/solar_hi.mp4" },
  lunar: { hi: "/videos/lunar_hi.mp4" },
};

export const flowVideo = (topicId: string, lang: Lang): string | null => VIDEOS[topicId]?.[lang] ?? null;
