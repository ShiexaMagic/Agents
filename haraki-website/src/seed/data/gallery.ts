/**
 * GALLERY — photos and YouTube videos.
 * PLACEHOLDER images — put real photos in /public/images/gallery/ and list them here with real captions.
 * width/height should match the real photo (used for layout; the grid crops thumbnails).
 */
import type { GalleryPhoto, GalleryVideo, Localized } from "./types";

const photo = (n: number, caption: Localized, width = 1200, height = 800): GalleryPhoto => ({
  src: `/images/gallery/photo-${n}.svg`,
  alt: caption,
  caption,
  width,
  height,
});

export const photos: GalleryPhoto[] = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) =>
  photo(n, { ka: `დროებითი ფოტო ${n}`, en: `Placeholder photo ${n}` }, ...((n === 2 || n === 5 || n === 9 ? [800, 1000] : [1200, 800]) as [number, number])),
);

// PLACEHOLDER videos (generic public YouTube videos) — replace with the theatre's own YouTube video ids.
export const videos: GalleryVideo[] = [
  {
    youtubeId: "aqz-KE-bpKQ",
    title: { ka: "სეზონის ტრეილერი (დროებითი ვიდეო)", en: "Season trailer (placeholder video)" },
    poster: "/images/gallery/video-1.svg",
  },
  {
    youtubeId: "ScMzIvxBSi4",
    title: { ka: "სკოლის ერთი დღე (დროებითი ვიდეო)", en: "A day at the school (placeholder video)" },
    poster: "/images/gallery/video-2.svg",
  },
];
