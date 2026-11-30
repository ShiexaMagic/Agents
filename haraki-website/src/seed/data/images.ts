/**
 * Real photos and posters from Haraki's Instagram (src/seed/images/real, src/seed/images/posters).
 * Descriptions from images/real/MANIFEST.md (Georgian translations written for the site).
 */
import { loc, type Localized } from "./types";

const CREDITS: [RegExp, Localized][] = [
  [/^chat-/, loc("ფოტო: საბა კენჭიშვილი / UNFPA", "Photo: Saba Kenchishvili / UNFPA")],
  [/^jocasta-raw-material-\d/, loc("ფოტო: თაკო რობაქიძე", "Photo: Tako Robakidze")],
  [/^three-sisters-\d/, loc("© ბექა წირეკიძე", "© Beka Tsirekidze")],
];
export const creditFor = (file: string) => CREDITS.find(([re]) => re.test(file.replace(/^.*\//, "")))?.[1];

/** Stage photos: file (in images/real) → what it shows. */
export const PHOTO_ALT: Record<string, Localized> = {
  "chat-1": loc("მსახიობი ბუშტებით სცენაზე", "Actress with balloons on stage"),
  "chat-2": loc("მსახიობი აგურის კედელთან, წითელი სკამები", "Actor by a brick wall, red chairs"),
  "chat-3": loc("იატაკზე მწოლიარე მსახიობი ლურჯ შუქზე", "Actor lying on the floor in blue light"),
  "pathetic-monologues-1": loc("დასი წითელ დეკორაციაში", "The ensemble on the red set"),
  "pathetic-monologues-2": loc("მოცეკვავე წითლად, წითელი ფარდები", "Dancer in red, red curtains"),
  "pathetic-monologues-3": loc("წითელი დეკორაცია — საერთო ხედი", "Wide shot of the full red set"),
  "hamlet-1": loc("სცენა, მაყურებელი ახლოს სხედს", "A scene with the audience close by"),
  "hamlet-2": loc("მსახიობები პროექციის ქვეშ სხედან", "Cast seated under the projection"),
  "hamlet-3": loc("მთელი დასი აგურის დარბაზში", "The full cast in the brick hall"),
  "ha-1": loc("შემსრულებელი ყვირის, შავი ფონი", "The performer screaming, black background"),
  "ha-2": loc("შემსრულებელი ცარიელ დარბაზში", "The performer in an empty auditorium"),
  "ha-3": loc("მარტოსული ფიგურა სიბნელეში", "A lone figure in the dark"),
  "jocasta-raw-material-1": loc("ოთხი მსახიობი სცენის შუქზე", "Four actresses under stage lights"),
  "jocasta-raw-material-2": loc("მსახიობი სინათლის სხივში, ბურუსი", "Actress in a beam of light, haze"),
  "jocasta-raw-material-3": loc("ორი მსახიობი იატაკზე", "Two actresses on the floor"),
  "persephone-1": loc("მსახიობი წითლად გადაფარებულ მაგიდაზე ხტება", "Actor jumping over a red-draped table"),
  "persephone-2": loc("მუხლმოყრილი მსახიობი, წითელი დეკორაცია", "Kneeling actress, red set"),
  "persephone-3": loc("მსახიობი მწვანე პერანგით, წითელი დეკორაცია", "Actor in a green shirt, red set"),
  "berserkers-i-mission-1": loc("ნიღბიანი მსახიობები ფერად კოსტიუმებში", "Masked cast in colourful costumes"),
  "berserkers-i-mission-2": loc("სცენა პალტოთი და ლურჯი კაბით", "Scene with the coat and the blue gown"),
  "berserkers-i-mission-3": loc("მსახიობი მოხატული ფარდის წინ, ნიღბები", "Actor before a painted curtain, masks"),
  "berserkers-at-home-1": loc("შემსრულებლები ბრჭყვიალა დეკორაციაში", "Performers on the tinsel set"),
  "berserkers-at-home-2": loc("დასი მუსიკალური ინსტრუმენტებით", "Ensemble with instruments"),
  "berserkers-at-home-3": loc("სცენის საერთო ხედი, იისფერი შუქი", "Wide stage shot, purple light"),
  "berserkers-harlequins-testament-1": loc("არლეკინი დინამიკებთან, წითელი შუქი", "Harlequin by the speakers, red light"),
  "berserkers-harlequins-testament-2": loc("არლეკინი სცენაზე", "Harlequin on stage"),
  "berserkers-harlequins-testament-3": loc("აფიშა — არლეკინი ახლო ხედით", "Poster — Harlequin close-up"),
  "berserkers-philoctetes-1": loc("მსახიობი პროჟექტორის წრეში", "Actor in a spotlight circle"),
  "berserkers-philoctetes-2": loc("მსახიობი ბეწვის პალტოში, ბნელი სცენა", "Actor in a fur coat, dark stage"),
  "berserkers-philoctetes-3": loc("ფიგურა თეთრ შუქში", "A figure in white light"),
  "berserkers-mission-remembering-a-myth-1": loc("სცენა თეთრი ქსოვილით, ლურჯი შუქი", "Scene with a white drape, blue light"),
  "berserkers-mission-remembering-a-myth-2": loc("ორი მსახიობი პლატფორმაზე", "Two actors on a platform"),
  "berserkers-mission-remembering-a-myth-3": loc("სცენა გიტარისტით", "Scene with a guitarist"),
  "life-x3-1": loc("წყვილი ჩამოკიდებული რეკვიზიტით, იისფერი დეკორაცია", "Couple with a hanging prop, purple set"),
  "life-x3-2": loc("წყვილი კამათობს, აგურის კედელი", "Couple arguing, brick wall"),
  "life-x3-3": loc("მსახიობი რგოლში, მსახიობები იატაკზე", "Actor in a hoop, actors on the floor"),
  "three-sisters-1": loc("ორი მსახიობი დივანზე", "Two actresses on a sofa"),
  "three-sisters-2": loc("სცენის საერთო ხედი მაყურებლით", "Wide stage shot with the audience"),
  "three-sisters-3": loc("შავ-თეთრი ჯგუფური სცენა", "Black-and-white group scene"),
  "the-tenant-1": loc("მსახიობები მაგიდასთან", "Actors at a table"),
  "the-tenant-2": loc("ორი მსახიობი მაგიდასთან", "Two actors at a table"),
  "the-tenant-3": loc("ჯგუფური სცენა, ლურჯი შუქი", "Group scene, blue light"),
  "brunteti-the-return-1": loc("მსახიობები მაგიდასთან", "Actresses at a table"),
  "brunteti-the-return-2": loc("შემსრულებლები კონუსური ქუდებით, იისფერი შუქი", "Performers with cone hats, purple light"),
  "brunteti-the-return-3": loc("ვერცხლისფერ კოსტიუმებში გამოწყობილი პერსონაჟები", "Silver-costumed characters"),
  "opus-1": loc("კამერული ანსამბლი და მაყურებელი", "Chamber ensemble with the audience"),
  "opus-2": loc("სავსე დარბაზი", "Wide view of a full audience"),
  "opus-3": loc("პიანისტი პროჟექტორის შუქზე", "Pianist in a spotlight"),
  "screen-sounds-1": loc("მუსიკოსი სინათლის პანელთან", "Musician at a light panel"),
  "screen-sounds-2": loc("მუსიკოსი პროექციის ფონზე", "Musician with the projection"),
  "screen-sounds-3": loc("აფიშა ეკრანის კადრით", "Poster with a screen image"),
  "projection-24-1": loc("დისკუსია მაყურებელთან, ეკრანი", "Discussion with the audience, screen"),
  "projection-24-2": loc("სავსე დარბაზი წითელ სავარძლებში", "Full audience in the red chairs"),
  "projection-24-3": loc("კინოდარბაზი ფილმის ჩვენებისას", "The screening hall during a film"),
};

/** Gallery page: 15 photos from the space and the seasons. */
export const GALLERY: { file: string; caption: Localized }[] = [
  { file: "gallery-01", caption: loc("სავსე დარბაზი", "A packed hall") },
  { file: "gallery-02", caption: loc("კინოკლუბის მაყურებელი ეკრანის წინ", "Film club audience facing the screen") },
  { file: "gallery-03", caption: loc("წარმოდგენა მოხატული ფონით და მაყურებელი", "A show with a painted backdrop and the audience") },
  { file: "gallery-04", caption: loc("შემსრულებელი მწვანედ განათებულ დეკორაციაში", "Performer on a green-lit set") },
  { file: "gallery-05", caption: loc("NixNoies-ის კონცერტი", "NixNoies concert") },
  { file: "gallery-06", caption: loc("პიანისტი პროჟექტორის შუქზე", "Pianist in a spotlight") },
  { file: "gallery-07", caption: loc("სცენა ლურჯ შუქზე", "A stage scene in blue light") },
  { file: "gallery-08", caption: loc("შავ-თეთრი: მოცეკვავეები ჭაღის ქვეშ", "Black-and-white: dancers under a chandelier") },
  { file: "gallery-09", caption: loc("წარმოდგენა აგურის კედელთან, მაყურებელი", "A show by the brick wall, with the audience") },
  { file: "gallery-10", caption: loc("ჩვენი სივრცე: განათებული დერეფანი-მარანი", "Our space: the lit corridor and cellar") },
  { file: "gallery-11", caption: loc("სავსე დარბაზი, მაყურებლის ხედი", "Full house, seen from the audience") },
  { file: "gallery-12", caption: loc("მაყურებელი წითელ-ფირუზისფერ თაღოვან შესასვლელთან", "Crowd at the red and teal arched entrance") },
  { file: "gallery-13", caption: loc("ლურჯად განათებული თაღი", "A blue-lit arch in the space") },
  { file: "gallery-14", caption: loc("დასი სარეპეტიციო გასვლაზე, 2019", "The company on a rehearsal retreat, 2019") },
  { file: "gallery-15", caption: loc("„ბერსერკების“ ღია ლაბორატორია", "The Berserkers open laboratory") },
];

/** Team photo file (images/real/team-<name>.jpg) → team member key (src/seed/data/team.ts). */
export const TEAM_PHOTOS: Record<string, string> = {
  "team-achi-arganashvili": "arganashvili",
  "team-ana-nikolashvili": "nikolashvili",
  "team-anano-makharadze": "makharadze",
  "team-anastasia-chanturaia": "chanturaia",
  "team-beka-khachidze": "khachidze",
  "team-davit-khorbaladze": "khorbaladze",
  "team-giorgi-giorganashvili": "giorganashvili",
  "team-giorgi-razmadze": "razmadze",
  "team-giviko-baratashvili": "baratashvili",
  "team-gvantsa-enukidze": "enukidze",
  "team-ilia-korkashvili": "korkashvili",
  "team-irakli-chkhikvadze": "chkhikvadze",
  "team-luka-japaridze": "japaridze",
  "team-mariam-megvinyte": "megvinyte",
  "team-natalia-gabisonia": "gabisonia",
  "team-nini-iashvili": "iashvili",
  "team-salome-maisashvili": "maisashvili",
  "team-sandro-kalandadze": "kalandadze",
  "team-shako-mirianashvili": "mirianashvili",
  "team-shio-khidasheli": "khidasheli",
  "team-sopiko-gvimradze": "gvimradze",
  "team-temo-rekhviashvili": "rekhviashviliTemo",
  // team-tamta-melashvili: Tamta Melashvili (author of CHAT) is not in the team list — not used.
};

/** Event series → photo and posters (newest first, as numbered). */
export const SERIES_IMAGES: Record<string, { photo: string; posters: string[] }> = {
  opus: { photo: "opus-1", posters: ["opus-poster-1", "opus-poster-2", "opus-poster-3"] },
  "screen-sounds": { photo: "screen-sounds-2", posters: ["screen-sounds-poster-1", "screen-sounds-poster-2", "screen-sounds-poster-3"] },
  "projection-24": { photo: "projection-24-1", posters: ["projection-24-poster-1", "projection-24-poster-2", "projection-24-poster-3", "projection-24-poster-4"] },
};

/** Performance slug → cover / extra stage photos / posters. */
export function performanceImages(slug: string, available: Set<string>) {
  const has = (f: string) => available.has(f);
  const photos = [1, 2, 3].map((n) => `${slug}-${n}`).filter(has);
  const posters = [1, 2].map((n) => `${slug}-poster-${n}`).filter(has);
  if (slug === "quartet") return { cover: undefined, gallery: [], posters }; // quartet-1 is the poster itself
  if (slug === "ha") return { cover: "ha-2", gallery: ["ha-1", "ha-3"].filter(has), posters }; // ha-2 is landscape
  return { cover: photos[0], gallery: photos.slice(1), posters };
}
