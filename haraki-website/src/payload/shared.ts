import type { Access, CollectionAfterChangeHook, CollectionAfterDeleteHook, Field, FieldAccess, GlobalAfterChangeHook, TextField } from "payload";

/** Bilingual label helper for the admin UI (Georgian first). */
export const l = (ka: string, en: string) => ({ ka, en });

// ---- Admin navigation groups ----
export const groups = {
  content: l("საიტის კონტენტი", "Site content"),
  shop: l("მაღაზია", "Shop"),
  inbox: l("შემოსული განაცხადები", "Inbox"),
  settings: l("პარამეტრები", "Settings"),
};

// ---- Access control ----
type Role = "admin" | "editor";
const roleOf = (user: unknown): Role | undefined => (user as { role?: Role } | null)?.role;

export const anyone: Access = () => true;
export const loggedIn: Access = ({ req }) => Boolean(req.user);
export const isAdmin: Access = ({ req }) => roleOf(req.user) === "admin";
export const nobody: Access = () => false;
export const fieldLoggedIn: FieldAccess = ({ req }) => Boolean(req.user);
export const fieldAdmin: FieldAccess = ({ req }) => roleOf(req.user) === "admin";
export const fieldNobody: FieldAccess = () => false;

// ---- On-demand revalidation: edits appear on the site immediately ----
/**
 * Re-renders every public page (both locales) and the sitemap. The site is small, so revalidating
 * the whole [lang] layout is simpler and safer than tracking individual paths.
 * Outside a Next.js request (seed script, CLI) revalidatePath throws — that is ignored on purpose.
 */
export async function revalidateSite(context?: Record<string, unknown>) {
  if (context?.disableRevalidate) return;
  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/[lang]", "layout");
    revalidatePath("/sitemap.xml");
  } catch {
    // not running inside Next.js — nothing to revalidate
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = async ({ doc, req }) => {
  await revalidateSite(req.context);
  return doc;
};
export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({ doc, req }) => {
  await revalidateSite(req.context);
  return doc;
};
export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc, req }) => {
  await revalidateSite(req.context);
  return doc;
};
export const contentHooks = { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] };

// ---- Slugs ----
const GEORGIAN: Record<string, string> = {
  ა: "a", ბ: "b", გ: "g", დ: "d", ე: "e", ვ: "v", ზ: "z", თ: "t", ი: "i", კ: "k", ლ: "l", მ: "m", ნ: "n",
  ო: "o", პ: "p", ჟ: "zh", რ: "r", ს: "s", ტ: "t", უ: "u", ფ: "p", ქ: "k", ღ: "gh", ყ: "q", შ: "sh",
  ჩ: "ch", ც: "ts", ძ: "dz", წ: "ts", ჭ: "ch", ხ: "kh", ჯ: "j", ჰ: "h",
};

export function slugify(input: string) {
  return input
    .toLowerCase()
    .split("")
    .map((c) => GEORGIAN[c] ?? c)
    .join("")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** URL slug: generated from the title when left empty (Georgian is transliterated), editable. */
export function slugField(from = "title"): TextField {
  return {
    name: "slug",
    type: "text",
    label: l("ბმული (slug)", "URL slug"),
    unique: true,
    index: true,
    admin: {
      position: "sidebar",
      description: l(
        "გვერდის მისამართის ნაწილი, მაგ. /ka/performances/hamlet. ცარიელს თავად შეივსება სათაურიდან — შეცვლა საჭირო არ არის.",
        "Part of the page address. Filled automatically from the title when empty.",
      ),
    },
    hooks: {
      beforeValidate: [
        ({ value, data, originalDoc }) => {
          if (typeof value === "string" && value.trim()) return slugify(value);
          const title = data?.[from] ?? originalDoc?.[from];
          const text = typeof title === "string" ? title : title?.en || title?.ka || "";
          return text ? slugify(text) : value;
        },
      ],
    },
  };
}

/** "Order" sort key is managed by Payload's drag-and-drop (collection `orderable: true`). */
export const sortableNote = l("რიგის შესაცვლელად სიაში გადაათრიეთ ჩანაწერები.", "Drag rows in the list to change the order.");

/**
 * Hidden bookkeeping for the automatic content import (src/seed). `key` identifies the seeded item,
 * `sourceHash` the imported content and `contentHash` the document as it was right after importing.
 * `humanEdited` is set whenever a logged-in person saves the document (admin or API) — from then on
 * the import leaves it alone. Saves by the importer itself (no user) never set it.
 */
export const seedField: Field = {
  name: "seed",
  type: "group",
  admin: { hidden: true },
  hooks: {
    beforeChange: [
      ({ value, originalDoc, operation, req }) => {
        if (!req?.user || req.context?.seeding) return value;
        // Created by a person (also "duplicate" in the admin): not an imported item, never matched by key.
        if (operation === "create") return { humanEdited: true };
        return { ...(originalDoc?.seed ?? {}), ...(value ?? {}), humanEdited: true };
      },
    ],
  },
  fields: [
    { name: "key", type: "text", index: true },
    { name: "sourceHash", type: "text" },
    { name: "contentHash", type: "text" },
    { name: "humanEdited", type: "checkbox" },
  ],
};

/** Upload fields that editors must fill, but the automatic import may leave empty if an image upload fails. */
export const requiredUnlessSeeding = (value: unknown, { req }: { req: { context?: Record<string, unknown> } }) => {
  const empty = value == null || (Array.isArray(value) && value.length === 0);
  if (!empty || req?.context?.seeding) return true;
  return "ეს ველი სავალდებულოა. / This field is required.";
};
