/**
 * PERFORMANCES — Haraki repertoire and archive
 * --------------------------------------------
 * Facts collected from biletebi.ge and festival listings (Nov 2026). Fields that were not
 * published there (exact dates, durations, prices, synopses) are intentionally left out —
 * add them when known. Nothing here is invented.
 *
 * NOTE: Georgian spellings of names that were only available in Latin script were
 * transliterated — VERIFY them (marked "verify" below).
 *
 * - `status: "repertoire"` productions are listed under "In repertoire" (in the order below).
 * - Add `dates: ["2027-01-15T19:00:00+04:00", ...]` to show exact upcoming dates on the site.
 * - Images are monochrome placeholders: put real photos in /public/images/performances/.
 */
import type { Localized, Performance } from "./types";

// ---- People (ka / en) ----
const p = (ka: string, en: string): Localized => ({ ka, en });
const kalandadze = p("სანდრო კალანდაძე", "Sandro Kalandadze");
const megvinetukhutsesi = p("მარიამ მეღვინეთუხუცესი", "Mariam Megvinetukhutsesi");
const makharadze = p("ანანო მახარაძე", "Anano Makharadze"); // verify ka spelling
const iashvili = p("ნინი იაშვილი", "Nini Iashvili"); // verify
const enukidze = p("გვანცა ენუქიძე", "Gvantsa Enukidze"); // verify
const nikolashvili = p("ანა ნიკოლაშვილი", "Ana Nikolashvili"); // verify
const chanturaia = p("ანასტასია ჭანტურაია", "Anastasia Chanturaia"); // verify
const jamburia = p("გიორგი ჯამბურია", "Giorgi Jamburia"); // verify
const khidesheli = p("მათე ხიდეშელი", "Mate Khidesheli"); // verify

// ---- Roles ----
const r = {
  text: p("ტექსტი", "Text"),
  author: p("ავტორი", "Author"),
  authorDirector: p("ავტორი და რეჟისორი", "Author & director"),
  director: p("რეჟისორი", "Director"),
  cast: p("მონაწილეობენ", "Cast"),
  performer: p("შემსრულებელი", "Performer"),
  set: p("სცენოგრაფია", "Set design"),
  costumes: p("კოსტიუმები", "Costumes"),
  music: p("მუსიკა", "Music"),
  sound: p("ხმის რეჟისურა", "Sound"),
};
const names = (...people: Localized[]): Localized => ({
  ka: people.map((x) => x.ka).join(", "),
  en: people.map((x) => x.en).join(", "),
});

const latecomers = p("დაგვიანებით მოსული მაყურებელი დარბაზში არ დაიშვება.", "Latecomers are not admitted.");

const img = (slug: string, title: Localized) => ({
  src: `/images/performances/${slug}.svg`,
  alt: { ka: `„${title.ka}“ — დროებითი სურათი`, en: `“${title.en}” — placeholder image` },
  width: 1200,
  height: 800,
});

const t = {
  jocasta: p("იოკასტე: ნედლი მასალა", "Jocasta: Raw Material"),
  persephone: p("პერსეფონე (სადაც სიცოცხლეს ვავიწყდები)", "Persephone (Where the Light Forgets Me)"),
  hamlet: p("ჰამლეტი", "Hamlet"),
  berserkersHome: p("ბერსერკები: შინ", "Berserkers: At Home"),
  berserkersMission: p("ბერსერკები: მისია", "Berserkers: Mission – Remembering a Myth"),
  ha: p("ჰა", "HA"),
  pathetic: p("პათეტიკური მონოლოგები", "Pathetic Monologues"),
  threeSisters: p("სამი და", "Three Sisters"),
};

export const performances: Performance[] = [
  {
    slug: "jocasta-raw-material",
    title: t.jocasta,
    status: "repertoire",
    summary: p(
      "მარიამ მეღვინეთუხუცესის ტექსტი სანდრო კალანდაძის რეჟისურით. პრემიერა შედგა 2025 წლის 10 სექტემბერს.",
      "A text by Mariam Megvinetukhutsesi, directed by Sandro Kalandadze. Premiered on 10 September 2025.",
    ),
    premiere: "2025-09-10",
    durationMinutes: 90,
    durationNote: p("ანტრაქტის გარეშე", "no intermission"),
    notes: [latecomers],
    ticketUrl: "https://biletebi.ge/en/theatres/iokaste",
    image: img("jocasta-raw-material", t.jocasta),
    credits: [
      { role: r.text, name: megvinetukhutsesi },
      { role: r.director, name: kalandadze },
      { role: r.cast, name: names(enukidze, iashvili, makharadze, nikolashvili) },
    ],
  },
  {
    slug: "persephone",
    title: t.persephone,
    status: "repertoire",
    summary: p(
      "პერსეფონეს ანტიკური მითის ახლებური წაკითხვა — როგორც ბრძოლის, გამძლეობისა და გადარჩენის პროცესი.",
      "A reinterpretation of the Ancient Greek myth of Persephone as a process of struggle, resilience and survival.",
    ),
    description: {
      ka: [
        "სპექტაკლი პერსეფონეს ანტიკურ მითს ბრძოლის, გამძლეობისა და გადარჩენის პროცესად იაზრებს.",
        "მისი თემებია მოპარული ბავშვობა, გოგონობა, სექსუალური ძალადობა, შინაგანი ტრანსფორმაცია და საკუთარ იდენტობასთან დაბრუნება.",
      ],
      en: [
        "The production reinterprets the Ancient Greek myth of Persephone as a process of struggle, resilience and survival.",
        "Its themes are stolen childhood, girlhood, sexual violence, inner transformation and the return to one's own identity.",
      ],
    },
    premiere: "2025-12-13",
    price: 30,
    priceFrom: true,
    ticketUrl: "https://biletebi.ge/en/theatres/persephone",
    image: img("persephone", t.persephone),
    credits: [
      { role: r.authorDirector, name: chanturaia },
      { role: r.cast, name: names(p("გივიკო ბარათაშვილი", "Giviko Baratashvili"), chanturaia, p("ლუკა ჯაფარიძე", "Luka Japaridze")) }, // verify
      { role: r.set, name: p("თამარ ნადირაძე", "Tamar Nadiradze") }, // verify
      { role: r.costumes, name: p("თინათინ კვინიკაძე", "Tinatin Kvinikadze") }, // verify
      { role: r.music, name: p("GABISKIRIAMALIA", "GABISKIRIAMALIA") },
      { role: r.sound, name: names(p("ლიზა ძაგანია", "Liza Dzagania"), p("საბა ფადიურაშვილი", "Saba Fadiurashvili")) }, // verify
    ],
  },
  {
    slug: "hamlet",
    title: t.hamlet,
    status: "repertoire",
    summary: p("სანდრო კალანდაძის დადგმა.", "Directed by Sandro Kalandadze."),
    ageRating: "18+",
    durationMinutes: 210,
    durationNote: p("ორი ანტრაქტით", "with two intermissions"),
    price: 39,
    notes: [latecomers],
    ticketUrl: "https://biletebi.ge/en/theatres/hamletii",
    image: img("hamlet", t.hamlet),
    credits: [{ role: r.director, name: kalandadze }],
  },
  {
    slug: "berserkers-at-home",
    title: t.berserkersHome,
    status: "repertoire",
    summary: p("გიორგი ჯამბურიას პიესა და დადგმა.", "Written and directed by Giorgi Jamburia."),
    durationMinutes: 90,
    ticketUrl: "https://biletebi.ge/en/haraki/berserkebi-shin",
    image: img("berserkers-at-home", t.berserkersHome),
    credits: [
      { role: r.authorDirector, name: jamburia },
      { role: r.costumes, name: khidesheli },
      { role: r.cast, name: names(iashvili, khidesheli, p("სოფიკო გვიმრაძე", "Sopiko Gvimradze"), p("შალვა დევდარიანი", "Shalva Devdariani")) }, // verify
    ],
  },
  {
    slug: "berserkers-mission",
    title: t.berserkersMission,
    status: "repertoire",
    summary: p(
      "გიორგი ჯამბურიას სპექტაკლი — დამოუკიდებელი თეატრის პრემია „თავისუფალის“ ლაურეატი.",
      "By Giorgi Jamburia — winner of the “Tavisupali” independent theatre award.",
    ),
    notes: [p("დამოუკიდებელი თეატრის პრემია „თავისუფალი“", "“Tavisupali” independent theatre award")],
    ticketUrl: "https://biletebi.ge/en/theatres/berserkers-mission---remembering-a-myth",
    image: img("berserkers-mission", t.berserkersMission),
    credits: [{ role: r.author, name: jamburia }],
  },
  {
    slug: "ha",
    title: t.ha,
    status: "repertoire",
    summary: p(
      "ექსპერიმენტული სოციალური დრამა — ერთი მსახიობის სპექტაკლი ანანო მახარაძის შესრულებით.",
      "An experimental social drama — a one-woman show performed by Anano Makharadze.",
    ),
    durationMinutes: 30,
    notes: [p("ნაჩვენებია თბილისის საერთაშორისო თეატრალურ ფესტივალზე, ინგლისური სუბტიტრებით.", "Shown at the Tbilisi International Festival of Theatre with English subtitles.")],
    ticketUrl: "https://biletebi.ge/en/haraki/ha---performansi",
    image: img("ha", t.ha),
    credits: [
      { role: r.text, name: megvinetukhutsesi },
      { role: r.director, name: kalandadze },
      { role: r.performer, name: makharadze },
    ],
  },
  {
    slug: "pathetic-monologues",
    title: t.pathetic,
    status: "repertoire",
    summary: p("თემო რეხვიაშვილის ტექსტი ილია კორკაშვილის რეჟისურით.", "A text by Temo Rekhviashvili, directed by Ilia Korkashvili."),
    ticketUrl: "https://biletebi.ge/en/theatres/patetikuri-monologebii",
    image: img("pathetic-monologues", t.pathetic),
    credits: [
      { role: r.author, name: p("თემო რეხვიაშვილი", "Temo Rekhviashvili") }, // verify
      { role: r.director, name: p("ილია კორკაშვილი", "Ilia Korkashvili") }, // verify
    ],
  },
  // ---- Archive ----
  {
    slug: "three-sisters",
    title: t.threeSisters,
    status: "archive",
    summary: p(
      "დასის პირველი სპექტაკლი ახალ სივრცეში (2021). 2022 წელს სპექტაკლმა საქართველოს რეგიონები მოიარა ჰაინრიხ ბიოლის ფონდის მხარდაჭერით.",
      "The company's first production in its new space (2021). In 2022 it toured the regions of Georgia with the support of the Heinrich Böll Foundation.",
    ),
    premiere: "2021",
    image: img("three-sisters", t.threeSisters),
    credits: [{ role: r.director, name: kalandadze }],
  },
];
