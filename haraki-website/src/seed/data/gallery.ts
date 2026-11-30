/**
 * GALLERY — PLACEHOLDER photos and videos (no real images available yet).
 * Replace them in the admin: Site content → Gallery — photos / videos.
 */
import { loc, type Localized } from "./types";

export const photos: { key: string; file: string; caption: Localized }[] = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({
  key: `photo-${n}`,
  file: `gallery/photo-${n}.svg`,
  caption: loc(`დროებითი ფოტო ${n}`, `Placeholder photo ${n}`),
}));

// Generic public YouTube videos used as PLACEHOLDERS — replace with the theatre's own.
export const videos: { key: string; youtubeId: string; title: Localized; poster: string }[] = [
  { key: "video-1", youtubeId: "aqz-KE-bpKQ", title: loc("დროებითი ვიდეო 1", "Placeholder video 1"), poster: "gallery/video-1.svg" },
  { key: "video-2", youtubeId: "ScMzIvxBSi4", title: loc("დროებითი ვიდეო 2", "Placeholder video 2"), poster: "gallery/video-2.svg" },
];
