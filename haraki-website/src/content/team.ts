/**
 * TEAM — founders, actors, guest directors and school teachers.
 * Names/roles from Haraki's public information. No bios are invented: add `bio` when the theatre
 * provides one. Photos are neutral placeholders — put portraits (e.g. 800×1000) in
 * /public/images/team/ and update `photo.src`.
 * NOTE: Georgian spellings of names only known in Latin script were transliterated — VERIFY ("verify").
 */
import type { Localized, TeamMember } from "./types";

const member = (id: string, name: Localized, role: Localized, photo: string): TeamMember => ({
  id,
  name,
  role,
  photo: {
    src: `/images/team/${photo}.svg`,
    alt: { ka: `${name.ka} — დროებითი ფოტო`, en: `${name.en} — placeholder photo` },
    width: 800,
    height: 1000,
  },
});

const actor = { ka: "მსახიობი", en: "Actor" };
const guestDirector = { ka: "მოწვეული რეჟისორი", en: "Guest director" };

export const founders: TeamMember[] = [
  member("sandro-kalandadze", { ka: "სანდრო კალანდაძე", en: "Sandro Kalandadze" }, { ka: "დამფუძნებელი, სამხატვრო ხელმძღვანელი", en: "Co-founder, artistic director" }, "director"),
  member(
    "mariam-megvinetukhutsesi",
    { ka: "მარიამ მეღვინეთუხუცესი", en: "Mariam Megvinetukhutsesi" },
    { ka: "დამფუძნებელი, დრამატურგი, თეატრის დირექტორი", en: "Co-founder, playwright, director of the theatre" },
    "founder-2",
  ),
];

export const actors: TeamMember[] = [
  member("anano-makharadze", { ka: "ანანო მახარაძე", en: "Anano Makharadze" }, actor, "actor-1"), // verify
  member("nini-iashvili", { ka: "ნინი იაშვილი", en: "Nini Iashvili" }, actor, "actor-2"), // verify
  member("gvantsa-enukidze", { ka: "გვანცა ენუქიძე", en: "Gvantsa Enukidze" }, actor, "actor-3"), // verify
  member("ana-nikolashvili", { ka: "ანა ნიკოლაშვილი", en: "Ana Nikolashvili" }, actor, "actor-4"), // verify
  member("mate-khidesheli", { ka: "მათე ხიდეშელი", en: "Mate Khidesheli" }, actor, "actor-5"), // verify
  member("sopiko-gvimradze", { ka: "სოფიკო გვიმრაძე", en: "Sopiko Gvimradze" }, actor, "actor-6"), // verify
  member("shalva-devdariani", { ka: "შალვა დევდარიანი", en: "Shalva Devdariani" }, actor, "actor-7"), // verify
];

export const guestDirectors: TeamMember[] = [
  member("giorgi-jamburia", { ka: "გიორგი ჯამბურია", en: "Giorgi Jamburia" }, guestDirector, "guest-1"), // verify
  member("anastasia-chanturaia", { ka: "ანასტასია ჭანტურაია", en: "Anastasia Chanturaia" }, guestDirector, "guest-2"), // verify
  member("ilia-korkashvili", { ka: "ილია კორკაშვილი", en: "Ilia Korkashvili" }, guestDirector, "guest-3"), // verify
];

/** PLACEHOLDER — school teachers will be provided by the theatre. */
export const teachers: TeamMember[] = [
  member("teacher-1", { ka: "პედაგოგი (დროებითი)", en: "Teacher (placeholder)" }, { ka: "სამსახიობო ოსტატობა", en: "Acting" }, "teacher-1"),
  member("teacher-2", { ka: "პედაგოგი (დროებითი)", en: "Teacher (placeholder)" }, { ka: "მეტყველება და მოძრაობა", en: "Voice & movement" }, "teacher-2"),
];
