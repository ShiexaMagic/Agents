/* eslint-disable @typescript-eslint/no-explicit-any -- Payload's translation objects are untyped records */
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import type { RichTextAdapterProvider } from "payload";

/** Georgian overrides for the rich-text editor's own strings (the rest falls back to English). */
const kaLexical = {
  general: {
    placeholder: "დაიწყეთ წერა ან დააჭირეთ „/“-ს ბრძანებებისთვის…",
    slashMenuBasicGroupLabel: "ძირითადი",
    slashMenuListGroupLabel: "სიები",
    toolbarItemsActive: "აქტიურია: {{count}}",
  },
  paragraph: { label: "აბზაცი" },
  heading: { label: "სათაური" },
  blockquote: { label: "ციტატა" },
  link: { label: "ბმული", loadingWithEllipsis: "იტვირთება…" },
  lists: { label: "სიები" },
  unorderedList: { label: "პუნქტებიანი სია" },
  orderedList: { label: "დანომრილი სია" },
  checklist: { label: "საკონტროლო სია" },
  horizontalRule: { label: "გამყოფი ხაზი" },
  upload: { label: "ფოტო / ფაილი" },
  relationship: { label: "კავშირი" },
  align: { alignLeftLabel: "მარცხნივ", alignCenterLabel: "ცენტრში", alignRightLabel: "მარჯვნივ", alignJustifyLabel: "თანაბრად" },
  indent: { decreaseLabel: "შეწევის შემცირება", increaseLabel: "შეწევის გაზრდა" },
  toolbar: { normalText: "ჩვეულებრივი ტექსტი", textAlign: "სწორება" },
};

function merge(base: any, over: any): any {
  if (!over || typeof over !== "object") return over ?? base;
  const out: any = { ...(base ?? {}) };
  for (const [k, v] of Object.entries(over)) out[k] = v && typeof v === "object" ? merge(out[k], v) : v;
  return out;
}

/**
 * The Lexical editor registers its UI strings only for Payload's built-in languages. Our admin also
 * runs in Georgian ("ka"), so copy the English strings for "ka" and apply the Georgian overrides.
 */
export function lexicalEditorWithGeorgian(): RichTextAdapterProvider {
  const base = lexicalEditor();
  return (async (args: any) => {
    const adapter = await (base as any)(args);
    const translations = args.config.i18n.translations as Record<string, any>;
    const en = translations.en?.lexical ?? {};
    translations.ka = { ...(translations.ka ?? {}), lexical: merge(en, kaLexical) };
    return adapter;
  }) as RichTextAdapterProvider;
}
