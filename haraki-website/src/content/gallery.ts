/**
 * GALLERY — photos and YouTube videos.
 * PLACEHOLDER images — put real photos in /public/images/gallery/ and list them here.
 * width/height should match the real photo (used for layout; the grid crops thumbnails).
 */
import type { GalleryPhoto, GalleryVideo, Localized } from "./types";

const photo = (n: number, caption: Localized, width = 1200, height = 800): GalleryPhoto => ({
  src: `/images/gallery/photo-${n}.svg`,
  alt: { ka: `${caption.ka} (დროებითი სურათი)`, en: `${caption.en} (placeholder image)` },
  caption,
  width,
  height,
});

export const photos: GalleryPhoto[] = [
  photo(1, { ka: "„მედეა“ — პრემიერა", en: "“Medea” — premiere" }),
  photo(2, { ka: "რეპეტიცია დიდ სცენაზე", en: "Rehearsal on the main stage" }, 800, 1000),
  photo(3, { ka: "„თოლია“ — მეორე მოქმედება", en: "“The Seagull” — act two" }),
  photo(4, { ka: "სკოლის საახალწლო სპექტაკლი", en: "School New Year performance" }),
  photo(5, { ka: "კულისებში", en: "Backstage" }, 800, 1000),
  photo(6, { ka: "„ჰამლეტი“ — ფინალი", en: "“Hamlet” — finale" }),
  photo(7, { ka: "მოზარდთა სტუდია", en: "Teen studio" }),
  photo(8, { ka: "მაყურებელთან შეხვედრა", en: "Meeting the audience" }),
  photo(9, { ka: "„ვეფხისტყაოსანი“", en: "“The Knight in the Panther's Skin”" }, 800, 1000),
];

// PLACEHOLDER video ids — replace with the theatre's own YouTube videos.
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
