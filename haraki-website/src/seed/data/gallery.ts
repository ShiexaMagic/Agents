/**
 * Gallery videos — generic public YouTube videos used as PLACEHOLDERS; replace them in the admin
 * (Site content → Gallery — videos). Gallery photos come from images/real (see data/images.ts).
 */
import { loc, type Localized } from "./types";

export const videos: { key: string; youtubeId: string; title: Localized; poster: string }[] = [
  { key: "video-1", youtubeId: "aqz-KE-bpKQ", title: loc("დროებითი ვიდეო 1", "Placeholder video 1"), poster: "gallery/video-1.svg" },
  { key: "video-2", youtubeId: "ScMzIvxBSi4", title: loc("დროებითი ვიდეო 2", "Placeholder video 2"), poster: "gallery/video-2.svg" },
];
