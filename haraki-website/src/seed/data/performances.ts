/**
 * Haraki productions — facts from the theatre's Instagram posts (instagram-overview.md) only.
 * Past dates are stored too; the site lists them compactly as "past performances".
 */
import { names, P, R } from "./people";
import { loc, type Localized } from "./types";

export type SeedDate = { date: string; timeUnknown?: boolean; note?: Localized; ticketUrl?: string };
export type SeedPerformance = {
  slug: string;
  title: Localized;
  status: "repertoire" | "archive";
  cycle?: Localized;
  summary?: Localized;
  description?: Localized<string[]>;
  textBy?: Localized;
  director?: Localized;
  credits: { role: Localized; name: Localized }[];
  durationMinutes?: number;
  intermissions?: number;
  ageRating?: string;
  premiere?: string;
  premiereYearOnly?: boolean;
  supporters?: Localized;
  ticketUrl?: string;
  notes?: Localized[];
  dates: SeedDate[];
};

const GENERAL_TICKETS = "https://biletebi.ge/haraki-theatre";

/** Tbilisi date + optional time ("20:00"). Without a time the date is stored at noon and marked "time unknown". */
const at = (ymd: string, time?: string, note?: Localized): SeedDate => ({
  date: `${ymd}T${time ?? "12:00"}:00+04:00`,
  ...(time ? {} : { timeUnknown: true }),
  ...(note ? { note } : {}),
});
const many = (ymds: string[], time?: string, note?: Localized) => ymds.map((d) => at(d, time, note));

const premiere = loc("პრემიერა", "Premiere");
const festival = loc("თბილისის საერთაშორისო თეატრალური ფესტივალი", "Tbilisi International Festival of Theatre");
const englishSubs = loc("ინგლისური სუბტიტრებით", "With English subtitles");
const studentDiscount = loc("სტუდენტური ფასდაკლება — მოგვწერეთ პირად შეტყობინებაში.", "Student discount — send us a direct message.");
const berserkers = loc("ბერსერკები / BRSRKB", "Berserkers / BRSRKB");

export const performances: SeedPerformance[] = [
  // ---------------- Repertoire ----------------
  {
    slug: "chat",
    title: loc("ჩატი", "CHAT"),
    status: "repertoire",
    summary: loc(
      "ციფრული ტექნოლოგიების მეშვეობით ჩადენილ ძალადობაზე — ჩაგვრის, შანტაჟისა და მუქარის ოთხი რეალური ისტორია.",
      "About violence committed through digital technology — four real stories of oppression, blackmail and threats.",
    ),
    description: {
      ka: [
        "სპექტაკლი ციფრული ტექნოლოგიების მეშვეობით ჩადენილ ძალადობას ოთხი რეალური ისტორიით — ჩაგვრით, შანტაჟითა და მუქარით — მოგვითხრობს.",
        "შექმნილია UNFPA-ს ინიციატივით, ევროკავშირისა და ესტონეთის საელჩოს მხარდაჭერით, UNFPA-ს კამპანია „Bodyright“-ის ფარგლებში.",
      ],
      en: [
        "The play tells four real stories of violence committed through digital technology — oppression, blackmail and threats.",
        "Created on UNFPA's initiative with the European Union and the Embassy of Estonia, as part of UNFPA's “Bodyright” campaign.",
      ],
    },
    textBy: P.melashvili,
    director: P.korkashvili,
    credits: [
      { role: R.videoProjection, name: P.khidasheli },
      { role: R.music, name: P.khorbaladze },
      { role: R.photographer, name: P.kenchishvili },
      { role: R.light, name: P.arganashvili },
      { role: R.sound, name: P.padiurashvili },
      { role: R.cast, name: names(P.gabisonia, P.iashvili, P.maisashvili, P.khachidze) },
    ],
    premiere: "2026-11-26",
    supporters: loc("UNFPA, ევროკავშირი, ესტონეთის საელჩო", "UNFPA, European Union, Embassy of Estonia"),
    ticketUrl: GENERAL_TICKETS,
    notes: [loc("UNFPA-ს პოსტის მიხედვით პრემიერა 25 ნოემბერს, ქალთა მიმართ ძალადობის აღმოფხვრის საერთაშორისო დღეს შედგა.", "According to UNFPA, the premiere was on 25 November, the International Day for the Elimination of Violence against Women.")],
    dates: [at("2026-11-26", "20:00", premiere), ...many(["2026-11-27", "2026-11-30"], "20:00")],
  },
  {
    slug: "pathetic-monologues",
    title: loc("პათეტიკური მონოლოგები", "Pathetic Monologues"),
    status: "repertoire",
    summary: loc("კომედია ორ მოქმედებად.", "A comedy in two acts."),
    textBy: P.rekhviashviliTemo,
    director: P.korkashvili,
    credits: [
      { role: R.designer, name: P.nadibaidze },
      { role: R.composer, name: P.khorbaladze },
      { role: R.producers, name: names(P.paichadze, P.tkeshelashvili) },
      { role: R.light, name: P.arganashvili },
      { role: R.sound, name: P.padiurashvili },
      { role: R.cast, name: names(P.tarkhnishvili, P.khachidze, P.razmadze, P.gabisonia, P.gvimradze, P.lashkhi, P.enukidze) },
    ],
    durationMinutes: 180,
    ageRating: "16+",
    premiere: "2023-12-10",
    ticketUrl: "https://biletebi.ge/theatres/patetikuri-monologebii",
    notes: [loc("ორი მოქმედება. კარები იხსნება 19:30-ზე.", "Two acts. Doors open at 19:30."), studentDiscount],
    dates: [
      ...many(["2023-12-10", "2023-12-12", "2023-12-13"], undefined, premiere),
      ...many(["2024-02-15", "2024-02-17", "2024-02-18"]),
      ...many(["2024-03-09", "2024-03-10", "2024-03-27"]),
      ...many(["2024-04-26", "2024-04-28", "2024-04-29"], undefined, loc("პირველად — ინგლისური სუბტიტრებით", "First time with English subtitles")),
      ...many(["2024-06-06", "2024-06-08"]),
      ...many(["2024-07-05", "2024-07-06"], "20:00"),
      at("2024-09-24", "17:00"),
      ...many(["2025-09-23", "2025-09-24"]),
      ...many(["2025-11-06", "2025-11-08", "2025-11-09"]),
      ...many(["2025-12-24", "2025-12-25"], undefined, loc("პრემიერიდან ორი წელი", "Two years since the premiere")),
      ...many(["2026-03-09", "2026-03-10", "2026-03-11", "2026-03-12"]),
      at("2026-09-09", undefined, loc("კომპოზიტორი ცოცხლად უკრავს; ინგლისური სუბტიტრებით", "The composer plays live; English subtitles")),
      ...many(["2026-10-22", "2026-10-23"], "20:00"),
      ...many(["2026-12-28", "2026-12-29"]),
    ],
  },
  {
    slug: "jocasta-raw-material",
    title: loc("იოკასტე: ნედლი მასალა", "Jocasta: Raw Material"),
    status: "repertoire",
    summary: loc(
      "სამი სიუჟეტური ხაზი — იოკასტე, ანტიგონე და კლარა — ანტიკური საბერძნეთიდან 1990-იანი წლების საქართველოს სამოქალაქო ომამდე.",
      "Three storylines — Jocasta, Antigone and Clara — moving from ancient Greece to Georgia's civil war of the 1990s.",
    ),
    description: {
      ka: [
        "სპექტაკლის სამი სიუჟეტური ხაზი — იოკასტე, ანტიგონე და კლარა — ანტიკური საბერძნეთიდან 1990-იანი წლების საქართველოს სამოქალაქო ომამდე მოძრაობს.",
        "კლარა უცხოელი ჟურნალისტია, რომელიც თბილისში ომს აშუქებს.",
      ],
      en: [
        "The play's three storylines — Jocasta, Antigone and Clara — move from ancient Greece to Georgia's civil war of the 1990s.",
        "Clara is a foreign journalist covering the war in Tbilisi.",
      ],
    },
    textBy: P.megvinyte,
    director: P.kalandadze,
    credits: [
      { role: R.scenography, name: P.okhikiani },
      { role: R.composer, name: P.zakareishvili },
      { role: R.videoProjection, name: P.khidasheli },
      { role: R.light, name: P.arganashvili },
      { role: R.sound, name: P.padiurashvili },
      { role: R.technicalAssistant, name: P.sirbilashvili },
      { role: R.cast, name: names(P.enukidze, P.iashvili, P.makharadze, P.nikolashvili) },
    ],
    durationMinutes: 100,
    intermissions: 0,
    ageRating: "18+",
    premiere: "2025-09-11",
    supporters: loc("ღვინის ქარხანა N1, ჰაინრიხ ბიოლის ფონდი, ფრიდრიხ ებერტის ფონდი", "Wine Factory N1, Heinrich Böll Foundation, Friedrich Ebert Foundation"),
    ticketUrl: "https://biletebi.ge/en/theatres/iokaste",
    dates: [
      ...many(["2025-09-11", "2025-09-12", "2025-09-13"], "19:00", premiere),
      ...many(["2025-10-15", "2025-10-17", "2025-10-18"]),
      ...many(["2025-11-13", "2025-11-15"]),
      ...many(["2026-03-27", "2026-03-28"], undefined, loc("განახლებული ვერსია", "Updated version")),
      ...many(["2026-04-23", "2026-04-24"], "20:00"),
      ...many(["2026-06-19", "2026-06-20"], undefined, loc("მიუნხენი, Residenztheater — ფესტივალ WELT/BÜHNE-ის გახსნა", "Munich, Residenztheater — opening the WELT/BÜHNE festival")),
      at("2026-09-18", "19:00", loc(`${festival.ka}; ინგლისური სუბტიტრებით`, `${festival.en}; English subtitles`)),
    ],
  },
  {
    slug: "persephone",
    title: loc("პერსეფონე (სადაც სინათლეს ვავიწყდები)", "Persephone (Where the Light Forgets Me)"),
    status: "repertoire",
    summary: loc(
      "კვლევაზე დაფუძნებული სადებიუტო საავტორო ნამუშევარი — პერსეფონეს მითი, როგორც გენდერულად სენსიტიური ხედვა იმაზე, თუ როგორ აყალიბებს ბავშვობის გამოცდილება ქალად ქცევას.",
      "A debut auteur work based on research — the Persephone myth retold as a gender-sensitive look at how childhood experience shapes becoming a woman.",
    ),
    textBy: P.chanturaia,
    director: P.chanturaia,
    credits: [
      { role: R.scenography, name: P.nadiradze },
      { role: R.costumes, name: P.kvinikadze },
      { role: R.composer, name: P.gabiskiriamalia },
      { role: R.sound, name: names(P.dzagania, P.padiurashvili) },
      { role: R.light, name: P.arganashvili },
      { role: R.cast, name: names(P.baratashvili, P.chanturaia, P.japaridze) },
    ],
    ageRating: "18+",
    premiere: "2025-12-12",
    supporters: loc("UNFPA", "UNFPA"),
    ticketUrl: "https://biletebi.ge/en/theatres/persephone",
    notes: [studentDiscount],
    dates: [
      ...many(["2025-12-12", "2025-12-13", "2025-12-14"], "20:00", premiere),
      ...many(["2026-02-11", "2026-02-12", "2026-02-14"]),
      ...many(["2026-03-05", "2026-03-06"], undefined, englishSubs),
      ...many(["2026-03-31", "2026-04-01"]),
      ...many(["2026-05-28", "2026-05-29"]),
      ...many(["2026-06-25", "2026-06-26"]),
      at("2026-09-16", "19:00", festival),
    ],
  },
  // ---- Berserkers cycle (with @pa.laboratory) ----
  {
    slug: "berserkers-harlequins-testament",
    title: loc("ბერსერკები: შინ – არლეკინის ანდერძი", "Berserkers: At Home – Harlequin's Testament"),
    status: "repertoire",
    cycle: berserkers,
    summary: loc("ციკლის „ბერსერკები“ ნაწილი, @pa.laboratory-სთან ერთად.", "Part of the Berserkers cycle, made with @pa.laboratory."),
    director: P.jamburia,
    credits: [
      { role: R.cast, name: P.khidesheli },
      { role: R.poet, name: P.gvimradze },
    ],
    ticketUrl: GENERAL_TICKETS,
    notes: [studentDiscount],
    dates: [at("2026-02-20", "20:00")],
  },
  {
    slug: "berserkers-philoctetes",
    title: loc("ბერსერკები: ფილოკტეტე", "Berserkers: Philoctetes"),
    status: "repertoire",
    cycle: berserkers,
    summary: loc("პრემიერა ქუთაისის თეატრ „ლიანდაგში“ შედგა 2025 წლის 7 ნოემბერს, თბილისში — 2026 წლის იანვარში.", "Premiered on 7 November 2025 at the “Liandagi” theatre in Kutaisi; Tbilisi premiere in January 2026."),
    director: P.jamburia,
    credits: [{ role: R.cast, name: names(P.chumashvili, P.sirbilashvili, P.tatishvili, P.kartozia, P.devdariani, P.khachidze, P.enukidze) }],
    premiere: "2025-11-07",
    ticketUrl: GENERAL_TICKETS,
    notes: [studentDiscount],
    dates: [
      at("2025-11-07", undefined, loc("პრემიერა ქუთაისში, თეატრი „ლიანდაგი“", "Premiere in Kutaisi, “Liandagi” theatre")),
      ...many(["2026-01-16", "2026-01-17"], undefined, loc("თბილისის პრემიერა", "Tbilisi premiere")),
    ],
  },
  {
    slug: "berserkers-mission-remembering-a-myth",
    title: loc("ბერსერკები: მისია – ერთი მითის გახსენება", "Berserkers: Mission – Remembering a Myth"),
    status: "repertoire",
    cycle: berserkers,
    summary: loc("ჰაინერ მიულერისა და დავით წერედიანის პოეზიის მიხედვით.", "After Heiner Müller and the poetry of Davit Tserediani."),
    director: P.jamburia,
    credits: [],
    ageRating: "18+",
    ticketUrl: "https://biletebi.ge/en/theatres/berserkers-mission---remembering-a-myth",
    notes: [studentDiscount],
    dates: [
      at("2026-04-16", "19:00"),
      at("2026-04-19", "18:00", loc("17 აპრილის ჩვენება გადავიდა 19 აპრილს", "The 17 April show moved to 19 April")),
      at("2026-05-16", "18:00"),
    ],
  },
  // ---------------- Archive ----------------
  {
    slug: "hamlet",
    title: loc("ჰამლეტი", "Hamlet"),
    status: "archive",
    summary: loc(
      "შექსპირის „ჰამლეტი“ ლელა სამნიაშვილის თარგმანით, სანდრო კალანდაძის დადგმა. ბოლო ჩვენებები 2026 წლის მარტში გაიმართა.",
      "Shakespeare's Hamlet in Lela Samniashvili's translation, directed by Sandro Kalandadze. The final performances took place in March 2026.",
    ),
    textBy: P.shakespeare,
    director: P.kalandadze,
    credits: [
      { role: R.translation, name: P.samniashvili },
      { role: R.textInserts, name: P.megvinyte },
      { role: R.scenography, name: P.okhikiani },
      { role: R.video, name: P.kalandadzeMariam },
      { role: R.composer, name: P.zakareishvili },
      { role: R.assistantDirectors, name: names(P.tkeshelashvili, P.rekhviashviliTemo) },
      { role: R.light, name: P.arganashvili },
      { role: R.sound, name: names(P.gharibashvili, P.padiurashvili) },
      { role: R.graphics, name: P.kimeridze },
      {
        role: R.cast,
        name: names(P.khachidze, P.lashkhi, P.giorganashvili, P.nikolashvili, P.chanturaia, P.rekhviashviliGigi, P.sirbilashvili, P.mirianashvili, P.makharadze, P.tsereteli, P.chkhikvadze),
      },
    ],
    durationMinutes: 210,
    intermissions: 2,
    ageRating: "18+",
    premiere: "2024-10-15",
    supporters: loc("Wine Factory, Coca-Cola, Stockton, თბილისის მერია", "Wine Factory, Coca-Cola, Stockton, Tbilisi City Hall"),
    ticketUrl: "https://biletebi.ge/en/theatres/hamletii",
    notes: [loc("ოთხსაათიანი ჰეპენინგი ყოფილ ღვინის მარნებში, ბარით „ოფელია“.", "A four-hour happening in the former wine cellars, with the bar “Ophelia”.")],
    dates: [
      ...many(["2024-10-15", "2024-10-16", "2024-10-17"], "20:00", premiere),
      ...many(["2024-12-13", "2024-12-15", "2024-12-16", "2024-12-19"]),
      ...many(["2025-09-15", "2025-09-17"]),
      ...many(["2025-10-09", "2025-10-10"], "19:00"),
      ...many(["2025-12-18", "2025-12-19"]),
      ...many(["2026-01-28", "2026-01-30"], "19:00"),
      ...many(["2026-03-18", "2026-03-20"], "19:00", loc("ბოლო ჩვენებები", "Final performances")),
    ],
  },
  {
    slug: "ha",
    title: loc("ჰა", "HA"),
    status: "archive",
    summary: loc("მონოსპექტაკლი — „ჰამლეტის“ ნაწილი. „ეს არ არის ომი - ეს რაღაც სხვაა“.", "A one-woman show, a piece of Hamlet. “This is not a war — it is something else.”"),
    textBy: P.megvinyte,
    director: P.kalandadze,
    credits: [
      { role: R.performer, name: P.makharadze },
      { role: R.designer, name: P.okhikiani },
      { role: R.video, name: P.kalandadzeMariam },
      { role: R.music, name: P.zakareishvili },
      { role: R.producer, name: P.gogokhia },
    ],
    premiere: "2024-06-01",
    ticketUrl: "https://biletebi.ge/en/haraki/ha---performansi",
    notes: [
      loc("2024 წლის ჩვენებების შემოსავალი „ჰამლეტის“ დადგმას მოხმარდა.", "Ticket income from the 2024 shows went to staging Hamlet."),
      loc("ედინბურგის ფრინჯ-ფესტივალი 2025: 14 ჩვენება.", "Edinburgh Fringe 2025: 14 shows."),
    ],
    dates: [
      at("2024-06-01", "18:00", premiere),
      at("2024-06-01", "20:00", premiere),
      at("2024-06-02", undefined, premiere),
      ...many(["2024-06-10", "2024-06-11"], "20:00"),
      at("2025-08-11", "14:10", loc("ედინბურგის ფრინჯი, C Aquila — 11–24 აგვისტო", "Edinburgh Fringe, C Aquila — 11–24 August")),
      at("2025-10-10", undefined, loc("„ჰამლეტის“ ფარგლებში", "Inside Hamlet")),
    ],
  },
  {
    slug: "berserkers-i-mission",
    title: loc("ბერსერკები I: მისია", "Berserkers I: The Mission"),
    status: "archive",
    cycle: berserkers,
    summary: loc("ჰაინერ მიულერის პიესის მიხედვით: სამი ფრანგი ემისარი იამაიკაზე, 1799 წელს.", "After Heiner Müller's play: three French emissaries in Jamaica in 1799."),
    textBy: P.muller,
    director: P.jamburia,
    credits: [
      { role: R.translation, name: P.jamburia },
      { role: R.cast, name: names(P.khidesheli, P.iashvili, P.gvimradze, P.khachidze, P.razmadze, P.makharadze) },
      { role: loc("მონაწილეობენ (2023)", "Also in 2023"), name: names(P.enukidze, P.rekhviashviliTemo, P.tediashvili) },
    ],
    premiere: "2022-11-19",
    supporters: loc("გერმანიის ფედერალური საგარეო საქმეთა სამინისტრო, გოეთეს ინსტიტუტი", "German Federal Foreign Office, Goethe-Institut"),
    notes: [loc("„თავისუფალი“ — წლის საუკეთესო სპექტაკლი.", "“Tavisupali” award — best play of the year.")],
    dates: [
      ...many(["2022-11-19", "2022-11-21", "2022-11-24"], undefined, premiere),
      ...many(["2022-12-06", "2022-12-08", "2022-12-11", "2022-12-12", "2022-12-14"]),
      ...many(["2023-07-10", "2023-07-12", "2023-07-13"]),
      at("2023-09-24", "13:00", festival),
      at("2023-11-05", "19:00", englishSubs),
    ],
  },
  {
    slug: "berserkers-at-home",
    title: loc("ბერსერკები: შინ", "Berserkers: At Home"),
    status: "archive",
    cycle: berserkers,
    summary: loc("სპექტაკლი-ლაბორატორია; ტექსტი რეჟისორმა და მსახიობებმა ერთად დაწერეს.", "A performance-lab with a text written jointly by the director and the actors."),
    director: P.jamburia,
    credits: [],
    premiere: "2024-05-09",
    ticketUrl: "https://biletebi.ge/en/haraki/berserkebi-shin",
    notes: [
      loc("2025 წლის ივნისში — „ბერსერკებთან: შინ – ღია ლაბორატორია“, შესვლა უფასო; შემოწირულობები ააიპ „მდგმურებს“.", "June 2025: “At Home with the Berserkers – open laboratory”, free admission; donations to the NGO “Mdgmurebi”."),
    ],
    dates: [
      ...many(["2024-05-09", "2024-05-10"], undefined, premiere),
      ...many(["2024-06-14", "2024-06-16"]),
      ...many(["2024-11-23", "2024-11-24"], undefined, loc("ინგლისური სუბტიტრებით; სტუდენტებისთვის 50% ფასდაკლება", "English subtitles; 50% student discount")),
      at("2025-06-21", "15:00", loc("ღია ლაბორატორია (~8 სთ), შესვლა უფასო", "Open laboratory (~8 h), free admission")),
      at("2025-06-22", "20:00", loc("ღია ლაბორატორია, შესვლა უფასო", "Open laboratory, free admission")),
      at("2025-06-28", undefined, loc("დახურვა: საუბარი", "Closing: talk")),
      at("2025-06-29", "15:00", loc("დახურვა: დაახლოებით 10-საათიანი ვერსია", "Closing: a roughly 10-hour version")),
    ],
  },
  {
    slug: "quartet",
    title: loc("ჰაინერ მიულერის „კვარტეტი“", "Heiner Müller's Quartet"),
    status: "archive",
    cycle: berserkers,
    textBy: P.muller,
    director: P.jamburia,
    credits: [
      { role: R.translation, name: P.jamburia },
      { role: R.cast, name: names(P.gabisonia, P.tsereteli, P.devdariani) },
    ],
    durationMinutes: 60,
    dates: [at("2025-06-30", undefined, loc("ღია ლაბორატორიის დახურვა", "Closing of the open laboratory")), ...many(["2025-10-21", "2025-10-22"], "20:00")],
  },
  {
    slug: "life-x3",
    title: loc("ცხოვრების სამი სახე", "Life x3"),
    status: "archive",
    summary: loc("შავი კომედია.", "A black comedy."),
    textBy: P.reza,
    director: P.kalandadze,
    credits: [
      { role: R.translation, name: P.otkhozoria },
      { role: R.cast, name: names(P.gabisonia, P.makharadze, P.razmadze, P.rekhviashviliTemo) },
    ],
    premiere: "2022-06-18",
    notes: [loc("ოქტომბრის ჩვენებებში თემო რეხვიაშვილს ბექა ხაჩიძე ცვლიდა.", "In October Beka Khachidze replaced Temo Rekhviashvili.")],
    dates: [
      ...many(["2022-06-18", "2022-06-19", "2022-06-21", "2022-06-23", "2022-06-24"], "20:00", premiere),
      at("2022-10-02", "17:00", festival),
      ...many(["2022-10-06", "2022-10-09", "2022-10-12"], undefined, festival),
    ],
  },
  {
    slug: "three-sisters",
    title: loc("სამი და", "Three Sisters"),
    status: "archive",
    summary: loc(
      "„ჰარაკის“ ახალ სივრცეში პირველი დადგმა (2021). ჰაინრიხ ბიოლის ფონდის მხარდაჭერით სპექტაკლი უფასოდ ჩავიდა რუსთავში, ოზურგეთსა და ბათუმში.",
      "Haraki's first production in its new space (2021). With the Heinrich Böll Foundation's support it toured Rustavi, Ozurgeti and Batumi free of charge.",
    ),
    textBy: P.megvinyte,
    director: P.kalandadze,
    credits: [{ role: R.cast, name: names(P.gabisonia, P.makharadze, P.chanturaia, P.razmadze, P.sharvashidze, P.khachidze) }],
    premiere: "2021-05-29",
    supporters: loc("ჰაინრიხ ბიოლის ფონდი (რეგიონული ტური)", "Heinrich Böll Foundation (regional tour)"),
    dates: [
      ...many(["2021-05-29", "2021-05-30"], undefined, premiere),
      ...many(["2021-09-25", "2021-09-26", "2021-09-29", "2021-09-30", "2021-10-01"], undefined, loc("ახალი „პრემიერა“", "Another “premiere”")),
      ...many(["2021-10-29", "2021-11-05"]),
      ...many(["2022-04-08", "2022-04-09"]),
      ...many(["2022-04-29", "2022-04-30"], undefined, loc("სტუდენტური ბილეთი 10 ₾ (სალაროში)", "Student tickets 10 ₾ at the door")),
      ...many(["2022-12-03", "2022-12-04"]),
    ],
  },
  {
    slug: "the-tenant",
    title: loc("მდგმური", "The Tenant"),
    status: "archive",
    summary: loc("„ჰარაკის“ პირველი სპექტაკლი, 2019 წელს ქარხანა MAUDI-ში დაიდგა.", "Haraki's first play, performed at the MAUDI factory in 2019."),
    textBy: P.karchkhadze,
    credits: [],
    premiere: "2019-01-01",
    premiereYearOnly: true,
    dates: [...many(["2021-12-17", "2021-12-18"], undefined, loc("ბოლო ჩვენებები", "Final shows"))],
  },
  {
    slug: "brunteti-the-return",
    title: loc("ბრუნტეტი: დაბრუნება", "Brunteti – The Return"),
    status: "archive",
    summary: loc("მუსიკალური სპექტაკლი kordz-ის ნაწარმოებ „1999“-ზე, kordz-ისა და Kluster5-ის მონაწილეობით.", "A musical play on kordz's piece “1999”, with kordz and Kluster5."),
    director: P.kalandadze,
    credits: [{ role: R.cast, name: names(P.makharadze, P.gabisonia, P.kavrelishvili, P.khachidze, P.razmadze, P.rekhviashviliTemo) }],
    premiere: "2023-02-05",
    notes: [loc("თებერვლის ჩვენებების ბილეთები გაიყიდა.", "The February shows sold out.")],
    dates: [
      ...many(["2023-02-05", "2023-02-06", "2023-02-07", "2023-02-08"], undefined, premiere),
      at("2023-02-11", undefined, loc("აბრეშუმის ფაბრიკა", "Silk Factory")),
      at("2023-09-27", "16:00", festival),
      at("2023-09-29", undefined, loc("ტური: მარჯანიშვილის თეატრი", "Tour: Marjanishvili Theatre")),
      at("2023-10-02", undefined, loc("ტური: გორი", "Tour: Gori")),
      at("2023-10-04", undefined, loc("ტური: ქუთაისი", "Tour: Kutaisi")),
      at("2023-10-06", undefined, loc("ტური: ბათუმი", "Tour: Batumi")),
    ],
  },
];
