/**
 * PAGE TEXTS (headings, intros, SEO titles/descriptions) for every page.
 * PLACEHOLDER — replace the texts with your own. Keep the `ka` and `en` keys.
 */
import type { Localized } from "./types";

type PageMeta = { title: Localized; description: Localized };

export const home = {
  meta: {
    title: { ka: "ჰარაკი — თეატრი და თეატრალური სკოლა", en: "Theatre Company Haraki — Theatre & School" },
    description: {
      ka: "სპექტაკლები, რეპერტუარი და სამსახიობო სკოლა თბილისის გულში.",
      en: "Performances, repertoire and an acting school in the heart of Tbilisi.",
    },
  } satisfies PageMeta,
  hero: {
    eyebrow: { ka: "სეზონი 2026 / 2027", en: "Season 2026 / 2027" },
    title: { ka: "სცენა, სადაც ისტორიები ცოცხლდება", en: "A stage where stories come alive" },
    text: {
      ka: "სანიმუშო ტექსტი: ჰარაკი არის დამოუკიდებელი თეატრი და სკოლა, სადაც კლასიკა და თანამედროვე დრამატურგია ერთ სცენაზე ხვდება ერთმანეთს.",
      en: "Placeholder text: Haraki is an independent theatre and school where classics and contemporary drama meet on one stage.",
    },
    primaryCta: { ka: "იხილე რეპერტუარი", en: "See the repertoire" },
    secondaryCta: { ka: "ჩაეწერე სკოლაში", en: "Join the school" },
  },
  upcoming: {
    eyebrow: { ka: "აფიშა", en: "Playbill" },
    title: { ka: "მალე სცენაზე", en: "Coming up on stage" },
  },
  school: {
    eyebrow: { ka: "თეატრალური სკოლა", en: "Theatre school" },
    title: { ka: "ისწავლე სცენაზე დგომა", en: "Learn to own the stage" },
    text: {
      ka: "სანიმუშო ტექსტი: სამსახიობო ოსტატობა, მეტყველება, მოძრაობა და იმპროვიზაცია — კურსები 6 წლიდან მოზრდილებამდე, პროფესიონალი პედაგოგების ხელმძღვანელობით.",
      en: "Placeholder text: acting, voice, movement and improvisation — courses from age 6 to adults, led by professional teachers.",
    },
    cta: { ka: "კურსების ნახვა", en: "Explore courses" },
  },
  /**
   * Key figures shown next to the quote. Intentionally EMPTY until real numbers are confirmed
   * (the column is hidden while the list is empty). Example:
   *   { value: "7", label: { ka: "სეზონი", en: "seasons" } },
   */
  stats: [] as { value: string; label: Localized }[],
  quote: {
    text: {
      ka: "თეატრი სარკეა, რომელშიც საზოგადოება საკუთარ თავს ხედავს.",
      en: "Theatre is a mirror in which society sees itself.",
    },
    author: { ka: "სანიმუშო ციტატა", en: "Placeholder quote" },
  },
  cta: {
    title: { ka: "გნახავთ დარბაზში", en: "See you in the auditorium" },
    text: {
      ka: "ბილეთები ხელმისაწვდომია ონლაინ და თეატრის სალაროში. ჯგუფური ვიზიტებისთვის დაგვიკავშირდით.",
      en: "Tickets are available online and at the box office. Contact us for group visits.",
    },
    primary: { ka: "ბილეთები", en: "Tickets" },
    secondary: { ka: "დაგვიკავშირდით", en: "Contact us" },
  },
};

export const performancesPage = {
  meta: {
    title: { ka: "სპექტაკლები და განრიგი", en: "Performances & schedule" },
    description: {
      ka: "ჰარაკის რეპერტუარი: მომავალი სპექტაკლები, თარიღები, ბილეთები და არქივი.",
      en: "Haraki repertoire: upcoming performances, dates, tickets and archive.",
    },
  } satisfies PageMeta,
  intro: {
    ka: "აირჩიეთ სპექტაკლი და შეიძინეთ ბილეთი ონლაინ. ყველა ჩვენება იწყება ზუსტად დანიშნულ დროს.",
    en: "Choose a performance and buy your ticket online. All shows start exactly on time.",
  },
};

export const schoolPage = {
  meta: {
    title: { ka: "თეატრალური სკოლა და კურსები", en: "Theatre school & courses" },
    description: {
      ka: "სამსახიობო კურსები ბავშვებისთვის, მოზარდებისა და მოზრდილებისთვის. რეგისტრაცია ონლაინ.",
      en: "Acting courses for children, teenagers and adults. Enroll online.",
    },
  } satisfies PageMeta,
  intro: {
    ka: "სანიმუშო ტექსტი: ჰარაკის სკოლა ასწავლის არა მხოლოდ სამსახიობო ხელოვნებას — ის ავითარებს თავდაჯერებულობას, ფანტაზიას და გუნდურ მუშაობას. სასწავლო წელი იწყება სექტემბერში, ჯგუფებში მიღება შესაძლებელია მთელი წლის განმავლობაში.",
    en: "Placeholder text: the Haraki school teaches more than acting — it builds confidence, imagination and teamwork. The academic year starts in September, and groups accept new students all year round.",
  },
};

export const aboutPage = {
  meta: {
    title: { ka: "ჩვენ შესახებ და დასი", en: "About us & the company" },
    description: {
      ka: "ჰარაკის ისტორია, მისია, სამხატვრო ხელმძღვანელი, მსახიობები და პედაგოგები.",
      en: "The story and mission of Haraki, our artistic director, actors and teachers.",
    },
  } satisfies PageMeta,
  intro: {
    ka: "ჩვენ ვქმნით თეატრს, რომელიც მაყურებელს ესაუბრება.",
    en: "We make theatre that speaks with its audience.",
  },
  history: {
    ka: [
      "სანიმუშო ტექსტი: ჰარაკი დაარსდა 2019 წელს მსახიობებისა და რეჟისორების მცირე ჯგუფის მიერ, რომელთაც სურდათ შეექმნათ ღია, ექსპერიმენტული სივრცე თბილისში.",
      "პირველი სპექტაკლი პატარა დარბაზში დაიდგა 40 მაყურებლისთვის. დღეს თეატრს მუდმივი დასი და საკუთარი სკოლა აქვს.",
      "ჩვენი რეპერტუარი აერთიანებს ქართულ და მსოფლიო კლასიკას, თანამედროვე დრამატურგიას და სპექტაკლებს ბავშვებისთვის.",
    ],
    en: [
      "Placeholder text: Haraki was founded in 2019 by a small group of actors and directors who wanted to create an open, experimental space in Tbilisi.",
      "The first performance was staged in a tiny hall for 40 spectators. Today the theatre has a permanent company and its own school.",
      "Our repertoire brings together Georgian and world classics, contemporary drama and performances for children.",
    ],
  } satisfies Localized<string[]>,
  milestones: [
    // PLACEHOLDER milestones — only the founding year (2019) is confirmed.
    { year: "2019", text: { ka: "თეატრის დაარსება", en: "The theatre is founded" } },
    { year: "20XX", text: { ka: "თეატრალური სკოლის გახსნა (დროებითი)", en: "The theatre school opens (placeholder)" } },
    { year: "20XX", text: { ka: "საკუთარი სცენა ღვინის ქარხანა N1-ში (დროებითი)", en: "Own stage at Wine Factory N1 (placeholder)" } },
  ] as { year: string; text: Localized }[],
  mission: {
    ka: "სანიმუშო ტექსტი: ჩვენი მისიაა, თეატრი ყველასთვის ხელმისაწვდომი გავხადოთ — ვიზრუნოთ ახალ თაობაზე, მხარი დავუჭიროთ ახალგაზრდა ავტორებს და შევქმნათ სივრცე, სადაც ხელოვნება და საზოგადოება ერთმანეთს ხვდება.",
    en: "Placeholder text: our mission is to make theatre accessible to everyone — to nurture a new generation, support young playwrights and create a space where art and society meet.",
  },
};

export const galleryPage = {
  meta: {
    title: { ka: "გალერეა — ფოტოები და ვიდეოები", en: "Gallery — photos & videos" },
    description: {
      ka: "კადრები ჰარაკის სპექტაკლებიდან, რეპეტიციებიდან და სკოლის ცხოვრებიდან.",
      en: "Moments from Haraki performances, rehearsals and school life.",
    },
  } satisfies PageMeta,
  intro: {
    ka: "კულისებს მიღმა და სცენაზე — ჩვენი სეზონები ფოტოებსა და ვიდეოებში.",
    en: "On stage and behind the scenes — our seasons in photos and videos.",
  },
};

export const contactPage = {
  meta: {
    title: { ka: "კონტაქტი", en: "Contact" },
    description: {
      ka: "ჰარაკის მისამართი, ტელეფონი, ელფოსტა და სალაროს სამუშაო საათები.",
      en: "Haraki address, phone, email and box office hours.",
    },
  } satisfies PageMeta,
  intro: {
    ka: "გაქვთ შეკითხვა ბილეთებზე, ჯგუფურ ვიზიტზე ან სკოლაზე? მოგვწერეთ ან დაგვირეკეთ.",
    en: "Questions about tickets, group visits or the school? Write or call us.",
  },
};
