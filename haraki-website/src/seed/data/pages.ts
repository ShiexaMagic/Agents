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
    eyebrow: { ka: "თბილისი · 2019 წლიდან", en: "Tbilisi · since 2019" },
    title: { ka: "დამოუკიდებელი თეატრალური კომპანია", en: "Independent theatre company" },
    text: {
      ka: "ჰარაკის რეპერტუარი თანამედროვე საზოგადოების პრობლემებს იკვლევს. ჩვენი პრინციპებია კვლევა, თანამშრომლობა და ექსპერიმენტი.",
      en: "Haraki's repertoire explores the problems of contemporary society. Our working principles are research, collaboration and experimentation.",
    },
    primaryCta: { ka: "იხილე რეპერტუარი", en: "See the repertoire" },
    secondaryCta: { ka: "ჩაეწერე სკოლაში", en: "Join the school" },
  },
  upcoming: {
    eyebrow: { ka: "აფიშა", en: "Playbill" },
    title: { ka: "რეპერტუარში", en: "In repertoire" },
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
   * Key figures shown next to the working principles (confirmed facts only; the column hides when the list is empty).
   */
  stats: [
    { value: "2019", label: { ka: "დაარსდა", en: "founded" } },
    { value: "2021", label: { ka: "საკუთარი სცენა", en: "own stage" } },
    { value: "7+", label: { ka: "სპექტაკლი", en: "productions" } },
  ] as { value: string; label: Localized }[],
  quote: {
    text: { ka: "კვლევა. თანამშრომლობა. ექსპერიმენტი.", en: "Research. Collaboration. Experimentation." },
    author: { ka: "ჩვენი სამუშაო პრინციპები", en: "Our working principles" },
  },
  cta: {
    title: { ka: "გნახავთ დარბაზში", en: "See you in the auditorium" },
    text: {
      ka: "ბილეთები ყველა სპექტაკლზე იყიდება biletebi.ge-ზე. ჯგუფური ვიზიტებისთვის დაგვიკავშირდით.",
      en: "Tickets for all productions are sold on biletebi.ge. Contact us for group visits.",
    },
    primary: { ka: "ბილეთები", en: "Tickets" },
    secondary: { ka: "დაგვიკავშირდით", en: "Contact us" },
  },
};

export const performancesPage = {
  meta: {
    title: { ka: "სპექტაკლები და განრიგი", en: "Performances & schedule" },
    description: {
      ka: "ჰარაკის რეპერტუარი: იოკასტე, პერსეფონე, ჰამლეტი, ბერსერკები, ჰა და სხვა. ბილეთები biletebi.ge-ზე.",
      en: "Haraki repertoire: Jocasta, Persephone, Hamlet, Berserkers, HA and more. Tickets on biletebi.ge.",
    },
  } satisfies PageMeta,
  intro: {
    ka: "ჰარაკის მიმდინარე რეპერტუარი. ჩვენების თარიღები და ბილეთები — biletebi.ge-ზე.",
    en: "Haraki's current repertoire. Show dates and tickets are on biletebi.ge.",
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
      ka: "ჰარაკის ისტორია და პრინციპები, დამფუძნებლები, მსახიობები და მოწვეული რეჟისორები.",
      en: "Haraki's story and principles, founders, actors and guest directors.",
    },
  } satisfies PageMeta,
  intro: {
    ka: "დამოუკიდებელი თეატრალური კომპანია, დაარსებული 2019 წელს.",
    en: "An independent theatre company founded in 2019.",
  },
  history: {
    ka: [
      "ჰარაკი დამოუკიდებელი თეატრალური კომპანიაა, რომელიც 2019 წელს დააარსეს სამხატვრო ხელმძღვანელმა სანდრო (ალექსანდრე) კალანდაძემ და დრამატურგმა მარიამ მეღვინეთუხუცესმა, რომელიც თეატრის დირექტორია.",
      "თავდაპირველად კომპანიის მიზანი იყო თეატრის მიტანა საქართველოს იმ რეგიონებში, სადაც კულტურული ცხოვრება ნაკლებად ხელმისაწვდომია. 2021 წლის 15 მაისს ჰარაკიმ საკუთარი მუდმივი სივრცე გახსნა ღვინის ქარხანა N1-ში.",
      "სანდრო კალანდაძის სპექტაკლები ნაჩვენებია გერმანიაში, შვეიცარიაში, დიდ ბრიტანეთსა და საქართველოში.",
    ],
    en: [
      "Haraki is an independent theatre company founded in 2019 by artistic director Sandro (Aleksandre) Kalandadze and playwright Mariam Megvinetukhutsesi, who is the theatre's director.",
      "The company's original aim was to bring theatre to culturally underserved regions of Georgia. On 15 May 2021 Haraki opened its permanent space at Wine Factory N1 in Tbilisi.",
      "Sandro Kalandadze's productions have toured Germany, Switzerland, the UK and Georgia.",
    ],
  } satisfies Localized<string[]>,
  milestones: [
    { year: "2019", text: { ka: "კომპანიის დაარსება", en: "The company is founded" } },
    { year: "2021", text: { ka: "საკუთარი სივრცე ღვინის ქარხანა N1-ში (15 მაისი) და პირველი სპექტაკლი — „სამი და“", en: "Own space at Wine Factory N1 (15 May) and the first production there, “Three Sisters”" } },
    { year: "2022", text: { ka: "„სამი დის“ ტური საქართველოს რეგიონებში ჰაინრიხ ბიოლის ფონდის მხარდაჭერით", en: "“Three Sisters” tours the regions of Georgia, supported by the Heinrich Böll Foundation" } },
    { year: "2025", text: { ka: "პრემიერები: „იოკასტე: ნედლი მასალა“ და „პერსეფონე“", en: "Premieres of “Jocasta: Raw Material” and “Persephone”" } },
  ] as { year: string; text: Localized }[],
  mission: {
    ka: "ჩვენი სამუშაო პრინციპებია კვლევა, თანამშრომლობა და ექსპერიმენტი. რეპერტუარი თანამედროვე საზოგადოების პრობლემებს იკვლევს.",
    en: "Our working principles are research, collaboration and experimentation. Our repertoire explores the problems of contemporary society.",
  },
};

export const galleryPage = {
  meta: {
    title: { ka: "გალერეა — ფოტოები და ვიდეოები", en: "Gallery — photos & videos" },
    description: {
      ka: "კადრები ჰარაკის სპექტაკლებიდან და რეპეტიციებიდან.",
      en: "Moments from Haraki performances and rehearsals.",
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
