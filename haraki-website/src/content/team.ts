/**
 * TEAM — artistic director, company (actors) and school teachers.
 * PLACEHOLDER names, bios and photos — replace with the real team.
 * Portraits: put square-ish photos (e.g. 800×1000) in /public/images/team/ and update `photo.src`.
 */
import type { Localized, TeamMember } from "./types";

const portrait = (file: string, alt: Localized) => ({
  src: `/images/team/${file}`,
  alt,
  width: 800,
  height: 1000,
});

export const director: TeamMember = {
  id: "nino-beridze",
  name: { ka: "ნინო ბერიძე", en: "Nino Beridze" },
  role: { ka: "დამფუძნებელი, სამხატვრო ხელმძღვანელი", en: "Founder & artistic director" },
  bio: {
    ka: "სანიმუშო ბიოგრაფია: დაამთავრა თბილისის შოთა რუსთაველის სახელობის თეატრისა და კინოს სახელმწიფო უნივერსიტეტი. დადგმული აქვს 30-ზე მეტი სპექტაკლი საქართველოსა და ევროპაში. მისი ნამუშევრები არაერთხელ დაჯილდოვდა საერთაშორისო ფესტივალებზე.",
    en: "Placeholder bio: graduated from the Shota Rustaveli Theatre and Film University in Tbilisi. She has directed more than 30 productions in Georgia and Europe, several of them awarded at international festivals.",
  },
  photo: portrait("director.svg", { ka: "ნინო ბერიძის პორტრეტი (დროებითი)", en: "Portrait of Nino Beridze (placeholder)" }),
};

export const actors: TeamMember[] = [
  {
    id: "ana-kapanadze",
    name: { ka: "ანა კაპანაძე", en: "Ana Kapanadze" },
    role: { ka: "მსახიობი", en: "Actor" },
    bio: { ka: "სანიმუშო ბიოგრაფია: დასში 2019 წლიდან. როლები: მედეა, არკადინა.", en: "Placeholder bio: with the company since 2019. Roles: Medea, Arkadina." },
    photo: portrait("actor-1.svg", { ka: "ანა კაპანაძის პორტრეტი (დროებითი)", en: "Portrait of Ana Kapanadze (placeholder)" }),
  },
  {
    id: "giorgi-maisuradze",
    name: { ka: "გიორგი მაისურაძე", en: "Giorgi Maisuradze" },
    role: { ka: "მსახიობი", en: "Actor" },
    bio: { ka: "სანიმუშო ბიოგრაფია: დასში 2019 წლიდან. როლები: ჰამლეტი, იასონი.", en: "Placeholder bio: with the company since 2019. Roles: Hamlet, Jason." },
    photo: portrait("actor-2.svg", { ka: "გიორგი მაისურაძის პორტრეტი (დროებითი)", en: "Portrait of Giorgi Maisuradze (placeholder)" }),
  },
  {
    id: "mariam-tsintsadze",
    name: { ka: "მარიამ ცინცაძე", en: "Mariam Tsintsadze" },
    role: { ka: "მსახიობი, პედაგოგი", en: "Actor & teacher" },
    bio: { ka: "სანიმუშო ბიოგრაფია: დასში 2020 წლიდან. როლები: ნინა ზარეჩნაია.", en: "Placeholder bio: with the company since 2020. Roles: Nina Zarechnaya." },
    photo: portrait("actor-3.svg", { ka: "მარიამ ცინცაძის პორტრეტი (დროებითი)", en: "Portrait of Mariam Tsintsadze (placeholder)" }),
  },
  {
    id: "davit-kharaishvili",
    name: { ka: "დავით ხარაიშვილი", en: "Davit Kharaishvili" },
    role: { ka: "მსახიობი, რეჟისორი", en: "Actor & director" },
    bio: { ka: "სანიმუშო ბიოგრაფია: დასში 2021 წლიდან. დადგა „გოდოს მოლოდინში“.", en: "Placeholder bio: with the company since 2021. Directed “Waiting for Godot”." },
    photo: portrait("actor-4.svg", { ka: "დავით ხარაიშვილის პორტრეტი (დროებითი)", en: "Portrait of Davit Kharaishvili (placeholder)" }),
  },
];

export const teachers: TeamMember[] = [
  {
    id: "tamar-lomidze",
    name: { ka: "თამარ ლომიძე", en: "Tamar Lomidze" },
    role: { ka: "სამსახიობო ოსტატობა (ბავშვები)", en: "Acting for children" },
    bio: { ka: "სანიმუშო ბიოგრაფია: მრავალწლიანი პედაგოგიური გამოცდილება ბავშვებთან.", en: "Placeholder bio: Many years of teaching experience with children." },
    photo: portrait("teacher-1.svg", { ka: "თამარ ლომიძის პორტრეტი (დროებითი)", en: "Portrait of Tamar Lomidze (placeholder)" }),
  },
  {
    id: "levan-japaridze",
    name: { ka: "ლევან ჯაფარიძე", en: "Levan Japaridze" },
    role: { ka: "მუსიკა და მეტყველება", en: "Music & voice" },
    bio: { ka: "სანიმუშო ბიოგრაფია: კომპოზიტორი და ვოკალის პედაგოგი.", en: "Placeholder bio: composer and voice coach." },
    photo: portrait("teacher-2.svg", { ka: "ლევან ჯაფარიძის პორტრეტი (დროებითი)", en: "Portrait of Levan Japaridze (placeholder)" }),
  },
  {
    id: "eka-gelashvili",
    name: { ka: "ეკა გელაშვილი", en: "Eka Gelashvili" },
    role: { ka: "სცენური მოძრაობა და ცეკვა", en: "Stage movement & dance" },
    bio: { ka: "სანიმუშო ბიოგრაფია: ქორეოგრაფი, თანამედროვე ცეკვის პედაგოგი.", en: "Placeholder bio: choreographer and contemporary dance teacher." },
    photo: portrait("teacher-3.svg", { ka: "ეკა გელაშვილის პორტრეტი (დროებითი)", en: "Portrait of Eka Gelashvili (placeholder)" }),
  },
];
