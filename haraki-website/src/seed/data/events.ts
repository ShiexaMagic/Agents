/**
 * Events at Haraki — from the Instagram posts (instagram-overview.md). Musicians' names are kept in
 * Latin script as they appear in the overview.
 */
import { loc, type Localized } from "./types";

export type SeedEvent = {
  key: string;
  series: "opus" | "screen-sounds" | "projection-24" | "concert" | "reading" | "other";
  title: Localized;
  text?: Localized;
  /** Tbilisi date "YYYY-MM-DD" (+ time "HH:MM") — omit when unknown */
  day?: string;
  time?: string;
  dateNote?: Localized;
  price?: Localized;
  ticketUrl?: string;
  link?: string;
};

const ig = (id: string) => `https://www.instagram.com/p/${id}/`;
const s = (ka: string, en: string) => loc(ka, en);
const same = (t: string) => loc(t, t);

const opus = (key: string, day: string | undefined, time: string | undefined, ka: string, en: string, post: string, extra: Partial<SeedEvent> = {}): SeedEvent => ({
  key: `opus-${key}`,
  series: "opus",
  title: same("OPUS"),
  text: s(ka, en),
  day,
  time,
  link: ig(post),
  ...extra,
});

export const events: SeedEvent[] = [
  // ---------- OPUS ----------
  opus("2026-11-29", "2026-11-29", "19:00", "თემო ნატობიძე და საბა მიქელაძე; სკრიაბინი, პროკოფიევი, მოცარტი.", "Temo Natobidze and Saba Mikeladze; Scriabin, Prokofiev, Mozart.", "Df5H-TPCai_", {
    dateNote: s("16+", "16+"),
  }),
  opus("2026-10-25", "2026-10-25", "20:00", "Kakabadze, Natobidze, Gogoberidze, Pirmisashvili.", "Kakabadze, Natobidze, Gogoberidze, Pirmisashvili.", "DejKXZ2gZ4h", {
    price: s("სტუდენტებისთვის 50% ფასდაკლება — მოგვწერეთ პირად შეტყობინებაში", "50% student discount — send us a direct message"),
  }),
  opus("2026-05-23", "2026-05-23", "20:00", "Pirmisashvili, Achba, Abakelia, Gogoberidze, Chokheli.", "Pirmisashvili, Achba, Abakelia, Gogoberidze, Chokheli.", "DYSWsBXiEtn", {
    ticketUrl: "https://biletebi.ge/concerts/opus-2305",
  }),
  opus("2026-02-28", "2026-02-28", "20:00", "შვიდი მუსიკოსი; შოპენი, ლისტი, შუბერტი.", "Seven musicians; Chopin, Liszt, Schubert.", "DU-dq3HiM2V"),
  opus("2025-11-12", "2025-11-12", "20:00", "სიმებიანი კვარტეტი და Chokheli, Bitsadze, Gogoberidze; ბეთჰოვენი, რაველი, შოსტაკოვიჩი.", "String quartet plus Chokheli, Bitsadze, Gogoberidze; Beethoven, Ravel, Shostakovich.", "DQuCiXGDUYk"),
  opus("vol-16", "2024-06-21", "21:00", "Vol. 16. გადმოტანილია 20 ივნისიდან დემონსტრაციის გამო.", "Vol. 16. Moved from 20 June because of a demonstration.", "C8RbFj4IGlw", {
    price: s("სტუდენტური ფასდაკლება სალაროში", "Student discount at the door"),
  }),
  opus("vol-15", "2024-02-29", undefined, "Vol. 15. Irma Gigani, სოლო ფორტეპიანო.", "Vol. 15. Irma Gigani, solo piano.", "C30qzWyIum-"),
  opus("vol-14", "2023-12-28", "21:00", "Vol. 14. პირველი OPUS ვოკალით — Naniko Dzidziguri.", "Vol. 14. The first OPUS with vocals, by Naniko Dzidziguri.", "C1H9fgGoFQv"),
  opus("vol-13", "2023-11-30", undefined, "Vol. 13. Mamardashvili, Alania, Pirmisashvili.", "Vol. 13. Mamardashvili, Alania, Pirmisashvili.", "C0CRpVlIR4b"),
  opus("vol-12", "2023-10-26", "21:00", "Vol. 12. Pirmisashvili და Gogoberidze.", "Vol. 12. Pirmisashvili and Gogoberidze.", "CyoKEVhIBno"),
  opus("2023-02", undefined, undefined, "Kvaliashvili, Pirmisashvili, Bitsadze, Natobidze.", "Kvaliashvili, Pirmisashvili, Bitsadze, Natobidze.", "Cok1bMWI88P", {
    dateNote: s("თებერვალი 2023 (თარიღი არ არის მითითებული)", "February 2023 (date not given)"),
  }),
  opus("christmas-2022", undefined, undefined, "საშობაო OPUS: Javakhidze, Mikeladze, Bitsadze, Pirmisashvili.", "Christmas OPUS: Javakhidze, Mikeladze, Bitsadze, Pirmisashvili.", "CmY30tuoYob", {
    dateNote: s("შობა 2022 (თარიღი არ არის მითითებული)", "Christmas 2022 (date not given)"),
  }),
  opus("finale-2022", undefined, undefined, "სეზონის ფინალი: Kancheli String Quartet, Pirmisashvili და Natobidze; შუმანი, შოსტაკოვიჩი.", "Season finale: Kancheli String Quartet with Pirmisashvili and Natobidze; Schumann, Shostakovich.", "CfboTA4o7uy", {
    dateNote: s("სეზონის ფინალი 2022 (თარიღი არ არის მითითებული)", "Season finale 2022 (date not given)"),
  }),
  opus("2022-06-12", "2022-06-12", "20:00", "Pirmisashvili, Natobidze, Tato Alania.", "Pirmisashvili, Natobidze, Tato Alania.", "CesitLloiu4", { price: s("20 ₾", "20 ₾") }),
  opus("2021-12-04", "2021-12-04", undefined, "Temo Natobidze, Lekso Pirmisashvili, Mirian Kvaliashvili.", "Temo Natobidze, Lekso Pirmisashvili, Mirian Kvaliashvili.", "CW701kOIsYG"),

  // ---------- Screen Sounds ----------
  {
    key: "screen-sounds-2026-12-05",
    series: "screen-sounds",
    title: same("Screen Sounds"),
    text: s(
      "JAVAKHETI (ნანუკა კუტიბაშვილი) · NATELA (გიორგი ქველიძე) · KVAVI (სანდრო ქათამაშვილი) · COLOPHON (ალექსანდრე კობერიძე).\nცოცხალი ხმა: ნიკა მაჩაიძე, Tete Noise, გიორგი კობერიძე.",
      "JAVAKHETI (Nanuka Kutibashvili) · NATELA (Giorgi Kvelidze) · KVAVI (Sandro Katamashvili) · COLOPHON (Aleksandre Koberidze).\nLive sound: Nika Machaidze, Tete Noise, Giorgi Koberidze.",
    ),
    day: "2026-12-05",
    time: "20:00",
    dateNote: s("კარები იხსნება 19:30-ზე", "Doors 19:30"),
    link: ig("Df2dRPAoazV"),
  },
  {
    key: "screen-sounds-2026-09-20",
    series: "screen-sounds",
    title: same("Screen Sounds"),
    text: s(
      "SCHULTZ AND YASHIN SPRING ADVENTURE და MARCH MEETS APRIL (ორივე — ნატო ბაგრატიონი და სოფო კობიძე) · JAVAKHETI (ნანუკა კუტიბაშვილი) · LIGHTS, HAZE (თათა მანაგაძე).\nცოცხალი მუსიკა: VAZHMARR, ანუკა ყიფშიძე, თაზო მეიფარიანი.",
      "SCHULTZ AND YASHIN SPRING ADVENTURE and MARCH MEETS APRIL (both by Nato Bagrationi and Sopo Kobidze) · JAVAKHETI (Nanuka Kutibashvili) · LIGHTS, HAZE (Tata Managadze).\nLive music: VAZHMARR, Anuka Kipshidze, Tazo Meipariani.",
    ),
    day: "2026-09-20",
    time: "20:00",
    link: ig("DcjUEe1oe4q"),
  },

  // ---------- Projection 24 ----------
  {
    key: "projection-24-2026-12-09",
    series: "projection-24",
    title: s("კინოკლუბი Projection 24 ბრუნდება", "Projection 24 film club returns"),
    day: "2026-12-09",
    price: s("10 ₾ / სტუდენტებისა და მოსწავლეებისთვის 5 ₾", "10 ₾ / 5 ₾ for students and pupils"),
    link: ig("Df7ZM4bCJiW"),
  },
  {
    key: "projection-24-paatashvili-100",
    series: "projection-24",
    title: s("ოპერატორი ფოკუსში: ლევან პაატაშვილი 100", "Cinematographer in focus: Levan Paatashvili 100"),
    text: s("18 ნოემბერს სტუმრები: ლანა ღოღობერიძე და ნანა ჯორჯაძე.", "On 18 November with guests Lana Gogoberidze and Nana Jorjadze."),
    day: "2026-10-28",
    dateNote: s("28 ოქტომბერი, 4, 11 და 18 ნოემბერი", "28 October, 4, 11 and 18 November"),
    price: s("10 ₾ / სტუდენტებისა და მოსწავლეებისთვის 5 ₾", "10 ₾ / 5 ₾ for students and pupils"),
    link: ig("De_9HdJphZU"),
  },
  {
    key: "projection-24-koberidze",
    series: "projection-24",
    title: s("კობერიძეების კინო: ხმა და გამოსახულება", "The Koberidzes' cinema: sound and image"),
    day: "2026-09-30",
    dateNote: s("30 სექტემბერი, 7 და 14 ოქტომბერი", "30 September, 7 and 14 October"),
    link: ig("Dd3LKrNiDAg"),
  },
  {
    key: "projection-24-modern-georgian-cinema",
    series: "projection-24",
    title: s("თანამედროვე ქართული კინოს საწყისები", "The beginnings of contemporary Georgian cinema"),
    text: s("სტუმრებით. „ქალაქი ანარა“ გადავიდა 25 აპრილს.", "With guests. “Anara City” moved to 25 April."),
    day: "2026-03-08",
    dateNote: s("8, 15 და 29 მარტი", "8, 15 and 29 March"),
    link: ig("DVibpMWiBXZ"),
  },
  {
    key: "projection-24-kotetishvili",
    series: "projection-24",
    title: s("ტატო კოტეტიშვილის რეტროსპექტივა", "Tato Kotetishvili retrospective"),
    day: "2026-02-15",
    time: "19:00",
    dateNote: s("15, 22 თებერვალი და 1 მარტი", "15, 22 February and 1 March"),
    link: ig("DUjAHaYiHjb"),
  },

  // ---------- Concerts & guest shows ----------
  {
    key: "concert-2026-12-13-pelargonia",
    series: "concert",
    title: same("Pelargonia & String Quartet + On The Road"),
    text: s("დაახლოებით 4 საათი; კესო სიდამონიძის ნახატების გამოფენა.", "About 4 hours; an exhibition of Keso Sidamonidze's paintings."),
    day: "2026-12-13",
    time: "19:00",
    link: ig("Df7XvFBCLTb"),
  },
  { key: "concert-2026-11-15-araushavs", series: "concert", title: same("Araushavs LIVE"), day: "2026-11-15", time: "21:00", dateNote: s("კარები 20:30; 16+", "Doors 20:30; 16+"), link: ig("DfHVdRtiCN9") },
  { key: "concert-2026-10-11-lexo-ratiani", series: "concert", title: s("Solo Lexo Ratiani", "Solo Lexo Ratiani"), day: "2026-10-11", time: "21:00", dateNote: s("კარები 20:00; 12+", "Doors 20:00; 12+"), link: ig("DdOMkQdoNay") },
  { key: "screening-2026-10-06-caucasus-cinema", series: "other", title: s("Caucasus Cinema — მოკლემეტრაჟიანები", "Caucasus Cinema shorts"), day: "2026-10-06", time: "20:00", price: s("შესვლა უფასოა", "Free admission"), link: ig("DdwaZeEoXnt") },
  { key: "concert-2026-06-30-lexo-ratiani", series: "concert", title: same("Lexo Ratiani"), day: "2026-06-30", price: s("30 ₾", "30 ₾"), link: ig("DZuBSWQoMCT") },
  { key: "concert-2026-06-06-kvali", series: "concert", title: s("კვალი", "Kvali"), day: "2026-06-06", link: ig("DYM3ZxGiHNZ") },
  { key: "concert-vaqo-solo", series: "concert", title: s("Vaqo-ს პირველი დიდი სოლო კონცერტი", "Vaqo's first big solo concert"), dateNote: s("თარიღი არ არის მითითებული; 2 საათი", "Date not given; 2 hours"), link: ig("DY17EcQo92s") },
  { key: "concert-2026-05-02-tserili", series: "concert", title: s("„წერილი“ — აკუსტიკური კონცერტი გია ტოიძესთან ერთად", "“Tserili” — acoustic concert with Gia Toidze"), day: "2026-05-02", dateNote: s("კარები 19:00", "Doors 19:00"), link: ig("DW36D08CLKR") },
  { key: "lecture-2026-04-29-jishkariani", series: "other", title: s("ზურა ჯიშკარიანის ლექცია „შეხვედრა სასწაულთან“", "Zura Jishkariani lecture “Meeting a Miracle”"), day: "2026-04-29", time: "20:00", link: ig("DXY7w6AjoTg") },
  { key: "concert-2026-04-03-nixnoies", series: "concert", title: s("NixNoies — სოლო", "NixNoies solo"), day: "2026-04-03", link: ig("DVEBIaqDdpZ") },
  { key: "standup-2026-02-27", series: "other", title: same("Standup Tbilisi"), day: "2026-02-27", time: "20:00", dateNote: s("20:00 და 22:00", "20:00 and 22:00"), link: ig("DVL9ps7iJ3f") },
  { key: "concert-2025-11-14-koleqtivi", series: "concert", title: same("koleqtivi"), day: "2025-11-14", link: ig("DQ1EQ5AjQb0") },
  { key: "concert-2025-10-24-nixnoies", series: "concert", title: same("NixNoies • gabiskiriamalia & Mariam Songhulashvili"), day: "2025-10-24", price: s("30 ₾ (სალაროში 40 ₾)", "30 ₾ (40 ₾ at the door)"), link: ig("DQG0S0rAR04") },
  { key: "concert-2025-09-28-vaqo", series: "concert", title: same("VAQO • gabiskiriamalia & Davit Khorbaladze"), day: "2025-09-28", price: s("35 ₾ (სალაროში 40 ₾)", "35 ₾ (40 ₾ at the door)"), link: ig("DOymWhMCGfo") },
  { key: "concert-2024-03-03-milena", series: "concert", title: s("მევიოლინე მილენას კონცერტი", "Concert by violinist Milena"), day: "2024-03-03", time: "20:00", link: ig("C30p0IIMFLE") },
  { key: "screening-2024-01-31-bread-and-roses", series: "other", title: s("კენ ლოუჩის „პური და ვარდები“", "Ken Loach's “Bread and Roses”"), day: "2024-01-31", price: s("შესვლა უფასოა", "Free admission"), link: ig("C2rxv0forg0") },
  { key: "concert-2023-12-23-on-the-road", series: "concert", title: same("On The Road"), day: "2023-12-23", price: s("25 ₾ ადრე, 35 ₾ მოგვიანებით, 40 ₾ სალაროში", "25 ₾ early, 35 ₾ later, 40 ₾ at the door"), link: ig("C0bJcR_oQGU") },
  { key: "event-2023-11-18-zrunva", series: "other", title: s("პროექტი „ზრუნვა“", "The “Zrunva” (Care) project"), day: "2023-11-18", time: "21:00", link: ig("CzYEu_5IKiq") },
  { key: "concert-2023-11-16-fundraiser", series: "concert", title: s("საქველმოქმედო კონცერტი", "Fundraiser concert"), day: "2023-11-16", link: ig("Czq_BtmI_aH") },
  { key: "concert-2023-07-29-sound-bridge", series: "concert", title: same("Sound Bridge"), day: "2023-07-29", price: s("შესვლა უფასოა", "Free admission"), link: ig("CvPROheo3jt") },
  { key: "event-2023-06-09-kiosk-ruleta", series: "other", title: same("Kiosk_Ruleta"), day: "2023-06-09", time: "20:00", dateNote: s("9 და 10 ივნისი", "9 and 10 June"), link: ig("CsifQwgIdgl") },
  { key: "screening-2023-03-25-butoh", series: "other", title: s("ბუტოს ცეკვის ფილმების ჩვენება", "Butoh dance film screenings"), day: "2023-03-25", dateNote: s("25 და 26 მარტი", "25 and 26 March"), link: ig("CqGSPC7IVmP") },
  { key: "concert-2023-02-18-heavenphetamine", series: "concert", title: same("Heavenphetamine + Shoji Asami"), day: "2023-02-18", link: ig("CovSBnlInLW") },
  { key: "screening-2022-05-02-taming-the-garden", series: "other", title: s("„ბაღის მოთვინიერება“ (სალომე ჯაში)", "“Taming the Garden” (Salomé Jashi)"), day: "2022-05-02", dateNote: s("2–4 მაისი", "2–4 May"), price: s("10 ₾", "10 ₾"), link: ig("Cc5mYUEIM_q") },
  { key: "concert-2022-04-16-din", series: "concert", title: s("Din / Tete Noise და სხვები", "Din / Tete Noise and others"), day: "2022-04-16", link: ig("CcUmidLozMS") },
  { key: "screening-2022-03-18-shorts", series: "other", title: s("ქართული მოკლემეტრაჟიანი ფილმები", "Georgian short films"), day: "2022-03-18", price: s("10 ₾ — უკრაინის დასახმარებლად", "10 ₾, to help Ukraine"), link: ig("CbICxWJItwx") },
  { key: "concert-2022-03-11-skazz", series: "concert", title: same("SKAZZ and GAMTENIA"), day: "2022-03-11", link: ig("Ca49sKaIDRy") },
  { key: "concert-2022-02-25-din", series: "concert", title: same("Din / Tetenoise"), day: "2022-02-25", link: ig("CaP6tfkIqa2") },

  // ---------- Readings & presentations ----------
  {
    key: "reading-2026-06-18-dramaturgy",
    series: "reading",
    title: s("საჯარო კითხვა — დრამატურგიის სახელოსნოს დასრულება", "Public reading at the end of the dramaturgy workshop"),
    day: "2026-06-18",
    time: "20:00",
    price: s("შესვლა უფასოა", "Free admission"),
    link: ig("DZaAIClsN49"),
  },
  {
    key: "reading-2023-11-10-poetry",
    series: "reading",
    title: s("პოეზიის საღამო", "Poetry evening"),
    text: s("პოეზიის საღამოები ბრუნდება — თითოეულს შეუძლია წაიკითხოს 3 ლექსამდე.", "Poetry evenings return — up to 3 poems each."),
    day: "2023-11-10",
    price: s("5 ₾", "5 ₾"),
    link: ig("Czb2nABocca"),
  },
  {
    key: "reading-2022-04-poetry",
    series: "reading",
    title: s("პოეზიის ღია საღამო", "Open poetry night"),
    dateNote: s("აპრილი 2022", "April 2022"),
    price: s("შესვლა უფასოა", "Free admission"),
    link: ig("CcyO_R1o68x"),
  },
  {
    key: "presentation-2023-09-20-denostalgia",
    series: "reading",
    title: s("De:nostalgia — ახალი ნომრის პრეზენტაცია და სეზონის გახსნა", "De:nostalgia issue presentation and season opening"),
    day: "2023-09-20",
    time: "19:00",
    link: ig("CxObgMtooS9"),
  },
  {
    key: "reading-2022-07-09-georgian-plays",
    series: "reading",
    title: s("ქართული პიესების კითხვის დღეები", "Georgian play reading days"),
    day: "2022-07-09",
    dateNote: s("9 და 10 ივლისი", "9 and 10 July"),
    price: s("შესვლა უფასოა", "Free admission"),
    link: ig("CfqfD1eowEX"),
  },
  {
    key: "presentation-2022-02-muller",
    series: "reading",
    title: s("ჰაინერ მიულერის პიესების კრებულის პრეზენტაცია", "Presentation of a Heiner Müller play collection"),
    dateNote: s("თებერვალი 2022", "February 2022"),
    link: ig("CahaSsiIIbn"),
  },
  {
    key: "presentation-2021-05-15-opening",
    series: "reading",
    title: s("ახალი სივრცის გახსნა და De:nostalgia-ს პრეზენტაცია", "New space opening and De:nostalgia presentation"),
    day: "2021-05-15",
    time: "15:00",
    dateNote: s("15:00–19:00", "15:00–19:00"),
    link: ig("CO2DDt8HK7m"),
  },
];
