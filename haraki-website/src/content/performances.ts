/**
 * PERFORMANCES (repertoire + archive)
 * -----------------------------------
 * PLACEHOLDER data — replace with the real repertoire.
 *
 * - A performance is shown under "Upcoming" while at least one of its `dates` is in the future,
 *   otherwise it moves to the "Past performances" archive automatically (pages re-check hourly).
 * - Dates: ISO format with Tbilisi offset (+04:00), e.g. "2026-12-12T19:00:00+04:00".
 * - Images: put files in /public/images/performances/ and update `image.src`.
 */
import type { Performance } from "./types";

const mainStage = { ka: "დიდი სცენა", en: "Main stage" };
const smallStage = { ka: "მცირე სცენა", en: "Small stage" };

export const performances: Performance[] = [
  {
    slug: "medea",
    title: { ka: "მედეა", en: "Medea" },
    summary: {
      ka: "ევრიპიდეს ტრაგედია სიყვარულზე, ღალატსა და შურისძიებაზე — თანამედროვე ინტერპრეტაციით.",
      en: "Euripides' tragedy of love, betrayal and revenge — in a contemporary staging.",
    },
    description: {
      ka: [
        "სანიმუშო ტექსტი: მედეა — კოლხი მეფის ასული, რომელმაც ყველაფერი გაწირა სიყვარულისთვის. როდესაც იასონი მას ღალატობს, მედეა იღებს გადაწყვეტილებას, რომელიც სამუდამოდ შეცვლის მათ ცხოვრებას.",
        "სპექტაკლი აერთიანებს ანტიკურ ტექსტს, ცოცხალ მუსიკას და მინიმალისტურ სცენოგრაფიას.",
      ],
      en: [
        "Placeholder text: Medea — the Colchian princess who sacrificed everything for love. When Jason betrays her, Medea makes a decision that will change their lives forever.",
        "The production combines the ancient text with live music and minimalist stage design.",
      ],
    },
    dates: ["2026-12-12T19:00:00+04:00", "2026-12-13T19:00:00+04:00", "2027-01-17T19:00:00+04:00"],
    stage: mainStage,
    ageRating: "16+",
    durationMinutes: 110,
    price: [20, 45],
    ticketUrl: "https://tkt.ge/",
    image: {
      src: "/images/performances/medea.svg",
      alt: { ka: "სცენა სპექტაკლიდან „მედეა“ (დროებითი სურათი)", en: "Scene from “Medea” (placeholder image)" },
      width: 1200,
      height: 800,
    },
    credits: [
      { role: { ka: "რეჟისორი", en: "Director" }, name: { ka: "ნინო ბერიძე", en: "Nino Beridze" } },
      { role: { ka: "მედეა", en: "Medea" }, name: { ka: "ანა კაპანაძე", en: "Ana Kapanadze" } },
      { role: { ka: "იასონი", en: "Jason" }, name: { ka: "გიორგი მაისურაძე", en: "Giorgi Maisuradze" } },
      { role: { ka: "მუსიკა", en: "Music" }, name: { ka: "ლევან ჯაფარიძე", en: "Levan Japaridze" } },
    ],
  },
  {
    slug: "the-seagull",
    title: { ka: "თოლია", en: "The Seagull" },
    summary: {
      ka: "ჩეხოვის კომედია ხელოვნებაზე, ოცნებებსა და აუხდენელ სიყვარულზე.",
      en: "Chekhov's comedy about art, dreams and unrequited love.",
    },
    description: {
      ka: [
        "სანიმუშო ტექსტი: ტბის პირას მდებარე მამულში ახალგაზრდა მწერალი ახალი თეატრალური ფორმების ძიებაშია, ხოლო ყველა გმირი ვიღაცას უიმედოდ უყვარს.",
        "ჩეხოვის ერთ-ერთი ყველაზე ცნობილი პიესა მცირე სცენის ინტიმურ სივრცეში.",
      ],
      en: [
        "Placeholder text: on a lakeside estate a young writer searches for new forms of theatre, while everyone is hopelessly in love with someone else.",
        "One of Chekhov's best-known plays in the intimate space of our small stage.",
      ],
    },
    dates: ["2026-12-19T19:30:00+04:00", "2026-12-20T19:30:00+04:00", "2027-02-07T19:30:00+04:00"],
    stage: smallStage,
    ageRating: "14+",
    durationMinutes: 140,
    price: 30,
    ticketUrl: "https://tkt.ge/",
    image: {
      src: "/images/performances/the-seagull.svg",
      alt: { ka: "სცენა სპექტაკლიდან „თოლია“ (დროებითი სურათი)", en: "Scene from “The Seagull” (placeholder image)" },
      width: 1200,
      height: 800,
    },
    credits: [
      { role: { ka: "რეჟისორი", en: "Director" }, name: { ka: "ნინო ბერიძე", en: "Nino Beridze" } },
      { role: { ka: "ნინა", en: "Nina" }, name: { ka: "მარიამ ცინცაძე", en: "Mariam Tsintsadze" } },
      { role: { ka: "ტრეპლევი", en: "Treplev" }, name: { ka: "დავით ხარაიშვილი", en: "Davit Kharaishvili" } },
    ],
  },
  {
    slug: "the-little-prince",
    title: { ka: "პატარა უფლისწული", en: "The Little Prince" },
    summary: {
      ka: "საოჯახო სპექტაკლი სანტ-ეგზიუპერის ზღაპრის მიხედვით — ბავშვებისა და მათი მშობლებისთვის.",
      en: "A family performance based on Saint-Exupéry's tale — for children and their parents.",
    },
    description: {
      ka: [
        "სანიმუშო ტექსტი: მფრინავი უდაბნოში ხვდება პატარა უფლისწულს, რომელიც მას თავის მოგზაურობაზე, ვარდსა და მელაზე უყვება.",
        "სპექტაკლში მონაწილეობენ თეატრალური სკოლის მოსწავლეები.",
      ],
      en: [
        "Placeholder text: a pilot stranded in the desert meets a little prince who tells him about his journey, his rose and the fox.",
        "Students of the theatre school perform alongside the company.",
      ],
    },
    dates: ["2026-12-27T12:00:00+04:00", "2027-01-03T12:00:00+04:00", "2027-01-04T12:00:00+04:00"],
    stage: mainStage,
    ageRating: "6+",
    durationMinutes: 70,
    price: 15,
    ticketUrl: "https://tkt.ge/",
    image: {
      src: "/images/performances/the-little-prince.svg",
      alt: { ka: "სცენა სპექტაკლიდან „პატარა უფლისწული“ (დროებითი სურათი)", en: "Scene from “The Little Prince” (placeholder image)" },
      width: 1200,
      height: 800,
    },
    credits: [
      { role: { ka: "რეჟისორი", en: "Director" }, name: { ka: "თამარ ლომიძე", en: "Tamar Lomidze" } },
      { role: { ka: "უფლისწული", en: "The Prince" }, name: { ka: "სკოლის მოსწავლეები", en: "School students" } },
    ],
  },
  {
    slug: "hamlet",
    title: { ka: "ჰამლეტი", en: "Hamlet" },
    summary: {
      ka: "შექსპირის ტრაგედია — ყოფნა ან არყოფნა, ჩვენი დროის კითხვად.",
      en: "Shakespeare's tragedy — to be or not to be, as a question for our time.",
    },
    description: {
      ka: [
        "სანიმუშო ტექსტი: დანიის უფლისწული მამის სიკვდილის საიდუმლოს ხსნის და ვალდებულებასა და ეჭვს შორის იხლართება.",
      ],
      en: [
        "Placeholder text: the Prince of Denmark uncovers the secret of his father's death and is torn between duty and doubt.",
      ],
    },
    dates: ["2027-02-14T19:00:00+04:00", "2027-02-15T19:00:00+04:00"],
    stage: mainStage,
    ageRating: "16+",
    durationMinutes: 165,
    price: [25, 50],
    ticketUrl: "https://tkt.ge/",
    soldOut: false,
    image: {
      src: "/images/performances/hamlet.svg",
      alt: { ka: "სცენა სპექტაკლიდან „ჰამლეტი“ (დროებითი სურათი)", en: "Scene from “Hamlet” (placeholder image)" },
      width: 1200,
      height: 800,
    },
    credits: [
      { role: { ka: "რეჟისორი", en: "Director" }, name: { ka: "ნინო ბერიძე", en: "Nino Beridze" } },
      { role: { ka: "ჰამლეტი", en: "Hamlet" }, name: { ka: "გიორგი მაისურაძე", en: "Giorgi Maisuradze" } },
    ],
  },
  // ---- Archive (all dates in the past) ----
  {
    slug: "the-cherry-orchard",
    title: { ka: "ალუბლის ბაღი", en: "The Cherry Orchard" },
    summary: {
      ka: "ჩეხოვის ბოლო პიესა გამქრალ სამყაროსა და ცვლილების გარდაუვალობაზე.",
      en: "Chekhov's final play about a vanishing world and the inevitability of change.",
    },
    description: {
      ka: ["სანიმუშო ტექსტი: სპექტაკლი ნაჩვენები იყო 2025–2026 წლების სეზონში."],
      en: ["Placeholder text: this production was shown during the 2025–2026 season."],
    },
    dates: ["2025-10-11T19:00:00+04:00", "2026-03-21T19:00:00+04:00"],
    stage: mainStage,
    ageRating: "12+",
    durationMinutes: 130,
    price: 30,
    image: {
      src: "/images/performances/the-cherry-orchard.svg",
      alt: { ka: "სცენა სპექტაკლიდან „ალუბლის ბაღი“ (დროებითი სურათი)", en: "Scene from “The Cherry Orchard” (placeholder image)" },
      width: 1200,
      height: 800,
    },
    credits: [{ role: { ka: "რეჟისორი", en: "Director" }, name: { ka: "თამარ ლომიძე", en: "Tamar Lomidze" } }],
  },
  {
    slug: "the-knight-in-the-panthers-skin",
    title: { ka: "ვეფხისტყაოსანი", en: "The Knight in the Panther's Skin" },
    summary: {
      ka: "რუსთველის პოემის სასცენო ვერსია — მეგობრობა, ერთგულება და სიყვარული.",
      en: "A stage version of Rustaveli's epic — friendship, loyalty and love.",
    },
    description: {
      ka: ["სანიმუშო ტექსტი: სპექტაკლი ნაჩვენები იყო 2024–2026 წლებში."],
      en: ["Placeholder text: this production was shown between 2024 and 2026."],
    },
    dates: ["2024-11-02T19:00:00+04:00", "2026-05-26T19:00:00+04:00"],
    stage: mainStage,
    ageRating: "10+",
    durationMinutes: 120,
    price: 25,
    image: {
      src: "/images/performances/the-knight-in-the-panthers-skin.svg",
      alt: { ka: "სცენა სპექტაკლიდან „ვეფხისტყაოსანი“ (დროებითი სურათი)", en: "Scene from “The Knight in the Panther's Skin” (placeholder image)" },
      width: 1200,
      height: 800,
    },
    credits: [{ role: { ka: "რეჟისორი", en: "Director" }, name: { ka: "ნინო ბერიძე", en: "Nino Beridze" } }],
  },
  {
    slug: "waiting-for-godot",
    title: { ka: "გოდოს მოლოდინში", en: "Waiting for Godot" },
    summary: {
      ka: "ბეკეტის აბსურდის კლასიკა ორ მეგობარზე, რომლებიც ელოდებიან მას, ვინც არასდროს მოდის.",
      en: "Beckett's absurdist classic about two friends waiting for someone who never comes.",
    },
    description: {
      ka: ["სანიმუშო ტექსტი: სპექტაკლი ნაჩვენები იყო მცირე სცენაზე 2026 წლის გაზაფხულზე."],
      en: ["Placeholder text: this production was shown on the small stage in spring 2026."],
    },
    dates: ["2026-04-18T19:30:00+04:00", "2026-04-19T19:30:00+04:00"],
    stage: smallStage,
    ageRating: "14+",
    durationMinutes: 100,
    price: 25,
    image: {
      src: "/images/performances/waiting-for-godot.svg",
      alt: { ka: "სცენა სპექტაკლიდან „გოდოს მოლოდინში“ (დროებითი სურათი)", en: "Scene from “Waiting for Godot” (placeholder image)" },
      width: 1200,
      height: 800,
    },
    credits: [{ role: { ka: "რეჟისორი", en: "Director" }, name: { ka: "დავით ხარაიშვილი", en: "Davit Kharaishvili" } }],
  },
];
