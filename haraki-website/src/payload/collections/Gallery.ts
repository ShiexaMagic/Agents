import type { CollectionConfig } from "payload";
import { anyone, contentHooks, groups, l, loggedIn, seedField, sortableNote } from "../shared";

export const GalleryPhotos: CollectionConfig = {
  slug: "gallery-photos",
  labels: { singular: l("გალერეის ფოტო", "Gallery photo"), plural: l("გალერეა — ფოტოები", "Gallery — photos") },
  orderable: true,
  defaultSort: "_order",
  admin: {
    group: groups.content,
    useAsTitle: "caption",
    defaultColumns: ["image", "caption"],
    description: l(`ფოტოები გალერეის გვერდზე. ${sortableNote.ka}`, `Photos on the Gallery page. ${sortableNote.en}`),
  },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: contentHooks,
  fields: [
    { name: "image", type: "upload", relationTo: "media", label: l("ფოტო", "Photo"), required: true },
    { name: "caption", type: "text", label: l("წარწერა", "Caption"), required: true, localized: true },
    seedField,
  ],
};

/** Accepts a full YouTube URL or just the id and stores the id. */
function youtubeId(value: unknown) {
  if (typeof value !== "string") return value;
  const v = value.trim();
  const m = v.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : v;
}

export const Videos: CollectionConfig = {
  slug: "videos",
  labels: { singular: l("ვიდეო", "Video"), plural: l("გალერეა — ვიდეოები", "Gallery — videos") },
  orderable: true,
  defaultSort: "_order",
  admin: {
    group: groups.content,
    useAsTitle: "title",
    defaultColumns: ["title", "youtube"],
    description: l(`YouTube ვიდეოები გალერეის გვერდზე. ${sortableNote.ka}`, `YouTube videos on the Gallery page. ${sortableNote.en}`),
  },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: contentHooks,
  fields: [
    { name: "title", type: "text", label: l("სათაური", "Title"), required: true, localized: true },
    {
      name: "youtube",
      type: "text",
      label: l("YouTube ბმული", "YouTube link"),
      required: true,
      admin: { description: l("ჩასვით ვიდეოს ბმული, მაგ. https://www.youtube.com/watch?v=…", "Paste the video link.") },
      hooks: { beforeValidate: [({ value }) => youtubeId(value)] },
    },
    {
      name: "poster",
      type: "upload",
      relationTo: "media",
      label: l("გარეკანის ფოტო", "Poster image"),
      admin: { description: l("ჩანს ვიდეოს ჩართვამდე.", "Shown before the video is played.") },
    },
    seedField,
  ],
};
